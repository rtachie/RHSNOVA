# Interpreting solar production

Dobos, A. P. (2014). PVWatts version 5 manual (NREL/TP-6A20-62641). National Renewable Energy Laboratory. DOI 10.2172/1158421. https://www.osti.gov/biblio/1158421
## Publication objective
Explain how PVWatts estimates grid-connected photovoltaic production from limited inputs.
## Main contribution
The model combines several submodels and built-in assumptions. The same rated capacity can produce different estimates as conditions change. An estimate cannot establish an actual meter reading.
## Application to SEMS
Keep measured daily kWh separate from rated kWp. A future comparison would need site and weather inputs and consistent time intervals.
## Individual Opinion
I believe that the PVWatts energy estimation approach could enhance the Energy Records module of SEMS in future development. I would use estimated solar energy generation as a reference for comparing actual recorded energy production. Significant differences between estimated and actual generation could be flagged for further investigation. However, estimated values should remain separate from actual meter readings to maintain data accuracy and integrity. This approach could help staff identify potential performance issues and make better maintenance decisions.
