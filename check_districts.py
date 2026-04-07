import pandas as pd

df = pd.read_csv("C:/Users/saich/Contacts/new/datasets/Newcropdata.csv")

df.columns = df.columns.str.strip()

districts = sorted(df["district_name"].dropna().unique())

print("Total districts:", len(districts))
print(districts)