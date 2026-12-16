from pathlib import Path

import pandas as pd
from evidently import Report
from evidently.presets import DataDriftPreset

reference = pd.read_csv("data/churn_v1.csv")
current = pd.read_csv("data/churn_v2.csv")

# Unify the renamed feature without changing source CSV files.
current = current.rename(columns={"monthly_fee": "monthly_charges"})

# Exclude customer_id because it is an identifier, not a model feature.
reference = reference.drop(columns=["customer_id"], errors="ignore")
current = current.drop(columns=["customer_id"], errors="ignore")

report = Report([DataDriftPreset()])
snapshot = report.run(
    reference_data=reference,
    current_data=current,
)

Path("drift").mkdir(exist_ok=True)
snapshot.save_html("drift/report.html")

print("Reference shape:", reference.shape)
print("Current shape:", current.shape)
print("Report saved: drift/report.html")
