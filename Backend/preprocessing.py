"""Convert raw KDD-style network traffic into the 41 features used by the models."""
import numpy as np
import pandas as pd

FEATURES = [
    "duration", "protocol_type", "service", "flag", "src_bytes", "dst_bytes", "land", "wrong_fragment", "urgent", "hot", "num_failed_logins", "logged_in", "num_compromised", "root_shell", "su_attempted", "num_root", "num_file_creations", "num_shells", "num_access_files", "num_outbound_cmds", "is_host_login", "is_guest_login", "count", "srv_count", "serror_rate", "srv_serror_rate", "rerror_rate", "srv_rerror_rate", "same_srv_rate", "diff_srv_rate", "srv_diff_host_rate", "dst_host_count", "dst_host_srv_count", "dst_host_same_srv_rate", "dst_host_diff_srv_rate", "dst_host_same_src_port_rate", "dst_host_srv_diff_host_rate", "dst_host_serror_rate", "dst_host_srv_serror_rate", "dst_host_rerror_rate", "dst_host_srv_rerror_rate",
]

# These are LabelEncoder's sorted categories from the KDD training set.
CATEGORY_MAPS = {
    "protocol_type": {value: index for index, value in enumerate(["icmp", "tcp", "udp"])},
    "service": {value: index for index, value in enumerate("IRC,X11,Z39_50,aol,auth,bgp,courier,csnet_ns,ctf,daytime,discard,domain,domain_u,echo,eco_i,ecr_i,efs,exec,finger,ftp,ftp_data,gopher,harvest,hostnames,http,http_2784,http_443,http_8001,imap4,iso_tsap,klogin,kshell,ldap,link,login,mtp,name,netbios_dgm,netbios_ns,netbios_ssn,netstat,nnsp,nntp,ntp_u,other,pm_dump,pop_2,pop_3,printer,private,red_i,remote_job,rje,shell,smtp,sql_net,ssh,sunrpc,supdup,systat,telnet,tftp_u,tim_i,time,urh_i,urp_i,uucp,uucp_path,vmnet,whois".split(","))},
    "flag": {value: index for index, value in enumerate("OTH,REJ,RSTO,RSTOS0,RSTR,S0,S1,S2,S3,SF,SH".split(","))},
}

LABEL_COLUMNS = {"label", "attack", "attack_type", "class", "target", "outcome"}


def _standardise_columns(frame):
    frame.columns = [str(column).strip().lower().replace(" ", "_").replace("-", "_") for column in frame.columns]
    # KDD raw files usually have no header. The first column will then be a duration value.
    if "duration" not in frame.columns and len(frame.columns) in (41, 42, 43):
        columns = FEATURES.copy()
        if len(frame.columns) >= 42:
            columns.append("label")
        columns.extend(f"extra_{i}" for i in range(len(frame.columns) - len(columns)))
        frame.columns = columns
    return frame


def prepare_traffic_dataframe(frame):
    """Clean a raw or pre-cleaned data frame and return model-ready features plus a summary."""
    if frame is None or frame.empty:
        raise ValueError("The uploaded file is empty.")

    frame = _standardise_columns(frame.copy())
    original_rows = len(frame)
    frame = frame.dropna(how="all").drop_duplicates().reset_index(drop=True)
    removed_rows = original_rows - len(frame)
    if frame.empty:
        raise ValueError("No usable rows remain after removing blank and duplicate rows.")

    missing_features = [column for column in FEATURES if column not in frame.columns]
    for column in missing_features:
        frame[column] = 0

    unknown_categories = 0
    prepared = pd.DataFrame(index=frame.index)
    for column in FEATURES:
        series = frame[column]
        if column in CATEGORY_MAPS:
            # Already encoded inputs remain valid; raw names are encoded to training values.
            values = series.astype(str).str.strip()
            numeric = pd.to_numeric(values, errors="coerce")
            raw_mask = numeric.isna()
            encoded = values.str.lower().map({key.lower(): value for key, value in CATEGORY_MAPS[column].items()})
            unknown_categories += int((raw_mask & encoded.isna() & values.ne("")).sum())
            prepared[column] = numeric.where(~raw_mask, encoded).fillna(-1)
        else:
            prepared[column] = pd.to_numeric(series, errors="coerce")

    prepared = prepared.replace([np.inf, -np.inf], np.nan)
    invalid_values = int(prepared.isna().sum().sum())
    prepared = prepared.fillna(prepared.median(numeric_only=True)).fillna(0).astype(float)
    return prepared[FEATURES], {
        "input_rows": original_rows,
        "analysed_rows": len(prepared),
        "duplicates_or_blank_rows_removed": removed_rows,
        "missing_features_filled": missing_features,
        "invalid_values_filled": invalid_values,
        "unknown_categories_encoded": unknown_categories,
    }
