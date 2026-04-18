import pandas as pd
import json
import os

df = pd.read_excel('Flexera.xlsx')

def generate_json_data():
    # We will build a list of states (including 'All India')
    states = df['State'].unique().tolist()
    
    # Determine available years dynamically instead of zero-padding
    available_years = sorted([str(y) for y in df['Year'].unique()])
    
    data_by_state = {}
    
    for state in states:
        df_state = df[df['State'] == state]
        state_payload = {}
        
        # 1. Tuition Enrollment Overview (Bar Chart)
        df_grades = df_state[(df_state['Grade'].isin(['Std I-II', 'Std III-V', 'Std VI-VIII', 'Std IX+'])) & 
                             (df_state['School_Type'] == 'All') & 
                             (df_state['Gender'] == 'All')]
        
        overview_data = {yr: {"year": yr, "Std I-II": 0, "Std III-V": 0, "Std VI-VIII": 0, "Std IX+": 0} for yr in available_years}
        pivot_grades = df_grades.pivot(index='Year', columns='Grade', values='Tuition_Pct').reset_index()
        
        for _, row in pivot_grades.iterrows():
            yr = str(int(row['Year']))
            if yr in overview_data:
                overview_data[yr] = {
                    "year": yr,
                    "Std I-II": row.get('Std I-II', 0),
                    "Std III-V": row.get('Std III-V', 0),
                    "Std VI-VIII": row.get('Std VI-VIII', 0),
                    "Std IX+": row.get('Std IX+', 0)
                }
        state_payload['overview_data'] = list(overview_data.values())
        
        # 2. Is tuition dependency growing? (Line Chart)
        # Using the same data
        state_payload['growth_data'] = list(overview_data.values())
        
        # 3. School Type Discrepancies (Table)
        df_school_type = df_state[(df_state['Grade'] == 'All') & 
                                  (df_state['Gender'] == 'All') & 
                                  (df_state['School_Type'].isin(['Govt', 'Private', 'All']))]
        
        def get_val(year, stype):
            val = df_school_type[(df_school_type['Year'] == year) & (df_school_type['School_Type'] == stype)]['Tuition_Pct']
            return f"{val.values[0]:.1f}%" if not val.empty else "N/A"
            
        state_payload['efficiency_data'] = [
            {"metric": "Govt Schools", "previous": get_val(2018, 'Govt'), "current": get_val(2021, 'Govt')},
            {"metric": "Private Schools", "previous": get_val(2018, 'Private'), "current": get_val(2021, 'Private')},
            {"metric": "Overall Average", "previous": get_val(2018, 'All'), "current": get_val(2021, 'All')}
        ]
        
        # 4. Gender Comparison (Bar Chart)
        df_gender = df_state[(df_state['Grade'] == 'All') & 
                             (df_state['School_Type'] == 'All') & 
                             (df_state['Gender'].isin(['Boys', 'Girls']))]
        
        gender_data = {yr: {"year": yr, "Boys": 0, "Girls": 0} for yr in available_years}
        pivot_gender = df_gender.pivot(index='Year', columns='Gender', values='Tuition_Pct').reset_index()
        for _, row in pivot_gender.iterrows():
            yr = str(int(row['Year']))
            if yr in gender_data:
                gender_data[yr] = {
                    "year": yr,
                    "Boys": row.get('Boys', 0),
                    "Girls": row.get('Girls', 0)
                }
        state_payload['reliability_data'] = list(gender_data.values())
        
        data_by_state[state] = state_payload

    # --- TOP 5 STATES COMPARISON DATA ---
    # Overall tuition Pct in 2021 (Averaging Boys and Girls since an 'All'/'All' row doesn't exist)
    df_all_states = df[(df['Grade'] == 'All') & (df['School_Type'] == 'All') & (df['Gender'].isin(['Boys', 'Girls'])) & (df['Year'] == 2021)]
    df_all_states = df_all_states[df_all_states['State'] != 'All India']
    
    # Group by state to get the mean between Boys and Girls
    df_state_means = df_all_states.groupby('State')['Tuition_Pct'].mean().reset_index()
    df_top_states = df_state_means.sort_values(by='Tuition_Pct', ascending=False).head(5)
    
    top_states_data = []
    for _, row in df_top_states.iterrows():
        top_states_data.append({
            "State": row['State'],
            "Dependency": row['Tuition_Pct']
        })
        
    final_json = {
        "states_list": states,
        "state_data": data_by_state,
        "top_states": top_states_data
    }
    
    return final_json

result = generate_json_data()

os.makedirs('edu-dashboard/src/data', exist_ok=True)
with open('edu-dashboard/src/data/dashboard_data.json', 'w') as f:
    json.dump(result, f, indent=4)
    
print("Successfully generated dashboard_data.json")
