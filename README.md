import sqlite3
import pandas as pd

# Connect to database
conn = sqlite3.connect("database.db")

# Read registered talent
df = pd.read_sql_query(
    "SELECT * FROM talents", conn
)

conn.close()

# Check missing values
print("Missing Values:")
print(df.isnull().sum())

# Remove duplicate records
df = df.drop_duplicates(subset=["email"])

# Employment analysis
print("\nEmployment Analysis:")
print(df["employment"].value_counts())

# Skills analysis
print("\nSkills Analysis:")
print(df["skills"].value_counts())

# Education analysis
print("\nEducation Analysis:")
print(df["education"].value_counts())

# Average experience
print("\nAverage Experience:")
print(df["experience"].mean())

# Save processed data
df.to_csv("processed_refugee_data.csv", index=False)

print("\nData processing completed!")
