import pandas as pd
import os

# ----------------------------
# Load Dataset
# ----------------------------
#BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, "datasets", "Newcropdata.csv")

df = pd.read_csv(DATA_PATH)

# Clean columns
df.columns = df.columns.str.strip()

df["district_name"] = df["district_name"].str.strip().str.lower()
df["season"] = df["season"].str.strip().str.lower()
df["crop_name"] = df["crop_name"].str.strip()
df["crop_type"] = df["crop_type"].str.strip()

# Convert numeric
df["production"] = pd.to_numeric(df["production"], errors="coerce")
df["yield"] = pd.to_numeric(df["yield"], errors="coerce")
df["area"] = pd.to_numeric(df["area"], errors="coerce")


# ----------------------------
# Get All Districts
# ----------------------------
def get_all_districts():
    return sorted(df["district_name"].dropna().unique())


# ----------------------------
# Get All Seasons
# ----------------------------
def get_all_seasons():
    return sorted(df["season"].dropna().unique())


# ----------------------------
# Top 3 Crops by Production
# ----------------------------





def get_top_crops(district, season, top_n=3):
    district = district.strip().lower()
    season = season.strip().lower()

    # First try exact match
    filtered = df[
        (df["district_name"] == district) &
        (df["season"] == season)
    ]

    # 🔥 If empty → fallback to district only
    if filtered.empty:
        print("⚠ No season match found. Using all seasons for district.")
        filtered = df[df["district_name"] == district]

    if filtered.empty:
        return []

    grouped = filtered.groupby(["crop_name", "crop_type"]).agg({
        "production": "sum",
        "yield": "mean",
        "area": "sum"
    }).reset_index()

    grouped["production_norm"] = grouped["production"] / grouped["production"].max()
    grouped["yield_norm"] = grouped["yield"] / grouped["yield"].max()
    grouped["area_norm"] = grouped["area"] / grouped["area"].max()

    grouped["score"] = (
        grouped["production_norm"] * 0.5 +
        grouped["yield_norm"] * 0.3 +
        grouped["area_norm"] * 0.2
    )

    ranked = grouped.sort_values(by="score", ascending=False)

    return ranked.head(top_n)[["crop_name", "crop_type"]].values.tolist()