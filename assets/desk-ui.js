(()=>{const {tools,groups,refs}={"tools":[{"name":"GSM tester","title":"Fabric weight","short":"Swatch test","path":"M4 5h16v4M4 5v14h5m11-6v6h-6M8 5v3m4-3v2m4-2v3M4 10h2m-2 4h3 M10 14a5 5 0 1 0 10 0 5 5 0 1 0-10 0M15 14l2-2","hint":"Weigh all cut samples together. Enter the area of one swatch and the buyer’s target GSM.","fields":[{"key":"mass","label":"Combined weight","unit":"g","value":9.1,"min":0.01,"max":100000,"step":"any"},{"key":"area","label":"Area per swatch","unit":"cm²","value":100,"min":0.01,"max":100000,"step":"any"},{"key":"count","label":"Swatches","unit":"pcs","value":5,"min":1,"max":10000,"step":1},{"key":"target","label":"Target weight","unit":"GSM","value":180,"min":0.01,"max":100000,"step":"any"},{"key":"tol","label":"Tolerance (±)","unit":"%","value":5,"min":0,"max":100,"step":"any"}],"method":"GSM = total grams × 10,000 ÷ (swatch area in cm² × number of swatches). Use equal-area swatches. A 10 cm × 10 cm square is 100 cm². The target range is inclusive. The comparison uses unrounded values.","slug":"gsm","group":"Fabric & yarn","ref":"mass"},{"name":"Fabric faults","title":"4-point inspection","short":"Roll grading","path":"M10 4H4v16h16v-6M4 9h5M9 4v8m-5 3h8m3 5v-5M12 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0m7 3 3 3","hint":"Enter the inspected length and cuttable width. Enter each fault’s distance from the start of the roll, or use the running yard number. The 4-point cap stays per running yard. Match the limit to your buyer’s area unit.","fields":[{"key":"length","label":"Inspected length","unit":"yd","value":100,"min":0.01,"max":100000,"step":"any"},{"key":"width","label":"Cuttable width","unit":"in","value":60,"min":0.01,"max":100000,"step":"any"},{"key":"limit","label":"Point limit","unit":"pts/100 yd²","value":40,"min":0,"max":100000,"step":"any"}],"method":"Example 4-point policy for linear defects measured along the longest dimension. Up to 3 in = 1 point, over 3 to 6 = 2, over 6 to 9 = 3, over 9 = 4. Holes up to 1 in = 2, larger = 4. Split continuous defects by affected running yard. Each yard is capped at 4 points. Points per 100 yd² = capped total × 3,600 ÷ (length in yards × width in inches). At or below the limit passes this numerical check only. Confirm the buyer’s rules on holes, critical faults and rejection.","slug":"four-point","group":"Quality","ref":"grade units"},{"name":"Wash shrinkage","title":"Dimensional change","short":"Wash test","path":"M3 4v16h18V4H3m0 6h18m-14-3h.3M11 7h.3M8 15c3-5 5 5 8 0","hint":"Measure between the same marks before and after washing. Negative shrinkage means the fabric grew.","fields":[{"key":"lb","label":"Length before","unit":"cm","value":50,"min":0.01,"max":100000,"step":"any"},{"key":"la","label":"Length after","unit":"cm","value":48,"min":0.01,"max":100000,"step":"any"},{"key":"wb","label":"Width before","unit":"cm","value":50,"min":0.01,"max":100000,"step":"any"},{"key":"wa","label":"Width after","unit":"cm","value":49,"min":0.01,"max":100000,"step":"any"},{"key":"tol","label":"Allowed change (±)","unit":"%","value":3,"min":0,"max":100,"step":"any"}],"method":"Shrinkage (%) = (before − after) ÷ before × 100. Area shrinkage (%) = (1 − area after ÷ area before) × 100, using the same marked rectangle. The example tolerance applies to the absolute change along each axis, including growth. Use the agreed wash and drying cycle.","slug":"shrinkage","group":"Quality","ref":"wash"},{"name":"Roll yield","title":"Fabric roll length","short":"Weight to length","path":"M3 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0m5 0h.2M5 11l9-6a5 5 0 0 1 6 8l-9 6m2-4 8 1-7 5-6-1","hint":"Use the full open fabric width. For tubular fabric, enter twice the laid-flat width. Exclude packaging from the gross weight.","fields":[{"key":"gross","label":"Roll with core","unit":"kg","value":26,"min":0.01,"max":100000,"step":"any"},{"key":"core","label":"Core weight","unit":"kg","value":1,"min":0,"max":100000,"step":"any"},{"key":"width","label":"Open width","unit":"cm","value":160,"min":0.01,"max":100000,"step":"any"},{"key":"gsm","label":"Fabric weight","unit":"GSM","value":180,"min":0.01,"max":100000,"step":"any"},{"key":"loss","label":"Unusable length","unit":"%","value":2,"min":0,"max":100,"step":"any"}],"method":"Net kg = gross kg − core kg. Total metres = net kg × 100,000 ÷ (GSM × width in cm). Usable metres = total metres × (1 − unusable % ÷ 100). One yard equals 0.9144 m. Assumes uniform width and GSM.","slug":"roll-length","group":"Fabric & yarn","ref":"mass units"},{"name":"Line efficiency","title":"Sewing performance","short":"Time & output","path":"M3 3v18h18M8 17v-4m5 4V8m5 9V5M6 8l4-4","hint":"Use good pieces and the average time attended per operator, excluding planned breaks. SAM is standard allowed minutes per piece.","fields":[{"key":"pcs","label":"Good output","unit":"pcs","value":720,"min":0,"max":1000000,"step":1},{"key":"sam","label":"SAM per piece","unit":"min","value":12,"min":0.01,"max":100000,"step":"any"},{"key":"people","label":"Operators","unit":"people","value":30,"min":1,"max":10000,"step":1},{"key":"mins","label":"Time per operator","unit":"min","value":480,"min":0.01,"max":1440,"step":"any"},{"key":"target","label":"Efficiency target","unit":"%","value":65,"min":0,"max":500,"step":"any"}],"method":"Efficiency = good pieces × SAM ÷ (operators × minutes attended per operator) × 100. The output target is rounded up to the next whole garment. Use the same labour scope for SAM and attended time.","slug":"efficiency","group":"Production","ref":"ie"},{"name":"FOB costing","title":"Garment price estimate","short":"Cost & margin","path":"M3 4h10l8 8-9 9-9-9zM8 8h.2M11 14l4-4m-4 0h.1M15 14h.1","hint":"Enter component costs in the selected units. Include allowances in fabric cost and origin export charges in other costs. The quote estimates a selling price, not a current market price.","fields":[{"key":"fabric","label":"Fabric","unit":"$/pc","value":1.84,"min":0,"max":100000,"step":"any"},{"key":"trim","label":"Trims & packing","unit":"$/pc","value":0.32,"min":0,"max":100000,"step":"any"},{"key":"cm","label":"Cut & make","unit":"$/pc","value":0.65,"min":0,"max":100000,"step":"any"},{"key":"wash","label":"Printing & wash","unit":"$/pc","value":0.16,"min":0,"max":100000,"step":"any"},{"key":"other","label":"Other costs","unit":"$/pc","value":0.18,"min":0,"max":100000,"step":"any"},{"key":"margin","label":"Gross margin","unit":"%","value":10,"min":0,"max":99.99,"step":0.01},{"key":"qty","label":"Order size","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1}],"method":"Estimated FOB per piece = total unit cost ÷ (1 − gross margin % ÷ 100). Margin is a percentage of selling price. Round the quote up to cents before multiplying by quantity. Use FOB for sea or inland waterway transport. Include all costs through loading at the agreed port. Exclude international freight and insurance. Confirm actual terms before quoting.","slug":"fob","group":"Costing","ref":"costing ship"},{"slug":"booking","group":"Fabric & yarn","name":"Fabric booking","title":"Fabric booking","short":"Knit consumption","ref":"bd mass","hint":"Enter the net body weight per garment. Book rib and trims separately.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"g","label":"Net per piece","unit":"g","value":200,"min":0.01,"max":100000,"step":"any"},{"key":"e","label":"Extra on net","unit":"%","value":5,"min":0,"max":100,"step":"any"}],"method":"Net kg = pieces × grams per piece ÷ 1,000. Add the entered percentage of net weight. Round the order up to whole kg. If waste is measured as a fraction of input, use the process yield tool instead.","path":"M3 6h18v12H3zM7 6v4m5-4v3m5-3v4"},{"slug":"yarn-count","group":"Fabric & yarn","name":"Yarn count","title":"Yarn count","short":"Tex, denier, Ne & Nm","ref":"tex units","hint":"Use the measured mass and length of the same yarn specimen.","fields":[{"key":"w","label":"Yarn mass","unit":"g","value":20,"min":0.0001,"max":100000,"step":"any"},{"key":"l","label":"Specimen length","unit":"m","value":1000,"min":0.01,"max":100000,"step":"any"}],"method":"Tex = grams × 1,000 ÷ metres. Denier = 9 × tex. Nm = metres per gram. English cotton count Ne = 453.59237 × Nm ÷ (840 × 0.9144), using 840-yard hanks per pound.","path":"M3 6h18v12H3zM7 6v4m5-4v3m5-3v4"},{"slug":"roll-mass","group":"Fabric & yarn","name":"Roll weight","title":"Roll weight","short":"Length to weight","ref":"units mass","hint":"Use open width, including both layers for flattened tubular fabric.","fields":[{"key":"l","label":"Roll length","unit":"yd","value":100,"min":0.01,"max":100000,"step":"any"},{"key":"w","label":"Open width","unit":"in","value":60,"min":0.01,"max":100000,"step":"any"},{"key":"g","label":"Fabric weight","unit":"GSM","value":180,"min":0.01,"max":100000,"step":"any"}],"method":"Area in m² = length in yards × 0.9144 × width in inches × 0.0254. Multiply by GSM and divide by 1,000 for kg. Fabric only, excluding the core.","path":"M3 6h18v12H3zM7 6v4m5-4v3m5-3v4"},{"slug":"yield","group":"Fabric & yarn","name":"Process yield","title":"Process yield","short":"Input loss to output","ref":"bd","hint":"Work backwards from finished fabric to estimate input weight. Enter losses for successive stages.","fields":[{"key":"kg","label":"Finished target","unit":"kg","value":1000,"min":0.01,"max":100000,"step":"any"},{"key":"a","label":"First stage loss","unit":"%","value":5,"min":0,"max":99.99,"step":"any"},{"key":"b","label":"Second stage loss","unit":"%","value":2,"min":0,"max":99.99,"step":"any"}],"method":"Each loss is a percentage of that stage’s input. Initial input = required output divided by both retained fractions. Assumes no weight gain or additions.","path":"M3 6h18v12H3zM7 6v4m5-4v3m5-3v4"},{"slug":"marker","group":"Cutting & trims","name":"Marker efficiency","title":"Marker efficiency","short":"Pattern utilisation","ref":"ie units","hint":"Use the combined area of all pattern pieces on one marker.","fields":[{"key":"l","label":"Marker length","unit":"m","value":5,"min":0.01,"max":100000,"step":"any"},{"key":"w","label":"Usable width","unit":"cm","value":150,"min":0.01,"max":100000,"step":"any"},{"key":"p","label":"Pattern area","unit":"m²","value":6,"min":0.01,"max":100000,"step":"any"}],"method":"Efficiency = 100 × pattern area ÷ marker rectangle area. Excludes end losses, selvedges beyond usable width and rejected panels.","path":"M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0"},{"slug":"woven","group":"Cutting & trims","name":"Woven booking","title":"Woven booking","short":"Length per dozen","ref":"bd units","hint":"Use a complete marker for the approved size ratio. This is an average consumption estimate.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"l","label":"Marker length","unit":"m","value":8,"min":0.01,"max":100000,"step":"any"},{"key":"p","label":"Pieces per marker","unit":"pcs","value":5,"min":1,"max":10000000,"step":1},{"key":"e","label":"Extra on net","unit":"%","value":5,"min":0,"max":100,"step":"any"}],"method":"Metres per piece = marker length ÷ complete garments per marker. Divide by 0.9144 for yards and multiply by order quantity with an allowance on net. Round booking up to whole yards. Confirm full lays separately.","path":"M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0"},{"slug":"lay","group":"Cutting & trims","name":"Cutting plan","title":"Cutting plan","short":"Plies & lays","ref":"ie bd","hint":"For one fabric, colour and fixed size ratio. Check size-level shortages before cutting.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"p","label":"Pieces per ply","unit":"pcs","value":6,"min":1,"max":10000000,"step":1},{"key":"h","label":"Maximum plies","unit":"plies","value":80,"min":1,"max":10000000,"step":1},{"key":"l","label":"Length per ply","unit":"m","value":8.6,"min":0.01,"max":100000,"step":"any"}],"method":"Round quantity divided by pieces per ply up to full plies. Round plies divided by maximum stack height up to full lays. Assumes a shorter final stack and no end loss.","path":"M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0"},{"slug":"thread","group":"Cutting & trims","name":"Sewing thread","title":"Sewing thread","short":"Seam to cones","ref":"coats bd","hint":"Use one stitch class and thread type. Measure all thread removed from a test seam. Repeat for other seams and colours.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"s","label":"Test seam","unit":"cm","value":10,"min":0.01,"max":100000,"step":"any"},{"key":"t","label":"Thread removed","unit":"cm","value":25,"min":0.01,"max":100000,"step":"any"},{"key":"m","label":"Seam per piece","unit":"m","value":5,"min":0.01,"max":100000,"step":"any"},{"key":"e","label":"Extra on net","unit":"%","value":10,"min":0,"max":100,"step":"any"},{"key":"c","label":"Cone length","unit":"m","value":5000,"min":0.01,"max":100000,"step":"any"}],"method":"Thread ratio = removed thread ÷ test seam length. Multiply by seam length per piece, quantity and allowance factor. Round total length divided by metres per cone up to a whole cone. Confirm needle and looper splits for different threads.","path":"M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0"},{"slug":"trims","group":"Cutting & trims","name":"Trim booking","title":"Trim booking","short":"Buttons, labels & packs","ref":"bd","hint":"One trim, colour and size at a time. Include spare buttons in the per-piece quantity.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"t","label":"Items per piece","unit":"pcs","value":6,"min":1,"max":10000000,"step":1},{"key":"e","label":"Extra on net","unit":"%","value":5,"min":0,"max":100,"step":"any"},{"key":"p","label":"Supplier pack","unit":"pcs","value":144,"min":1,"max":10000000,"step":1},{"key":"s","label":"Usable stock","unit":"pcs","value":0,"min":0,"max":10000000,"step":1}],"method":"Order items = max(0, rounded-up requirement with extra − stock). Round up to complete packs. One gross is 144 items.","path":"M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0"},{"slug":"capacity","group":"Production","name":"Line capacity","title":"Line capacity","short":"Output & lead time","ref":"ie","hint":"Use one line, one shift per day and an expected working efficiency. This estimate pools labour. Use the Operation Bulletin to check individual stations.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"p","label":"Operators","unit":"people","value":30,"min":1,"max":10000000,"step":1},{"key":"m","label":"Time per shift","unit":"min","value":480,"min":0.01,"max":1440,"step":"any"},{"key":"s","label":"Garment SMV","unit":"min","value":12,"min":0.01,"max":100000,"step":"any"},{"key":"eff","label":"Efficiency","unit":"%","value":65,"min":0.01,"max":500,"step":"any"}],"method":"Finished units per shift = floor(operators × minutes × efficiency ÷ 100 ÷ SMV). Round order divided by whole shift output up to working days. Excludes learning curves, holidays and external delays.","path":"M4 20V5m0 15h17M8 16v-4m5 4V9m5 7V4"},{"slug":"smv","group":"Production","name":"SMV study","title":"SMV study","short":"Cycle time & rating","ref":"ie","hint":"Enter total observed time for repeated cycles of one operation. Allowance is applied to basic time.","fields":[{"key":"t","label":"Observed total","unit":"sec","value":300,"min":0.01,"max":100000,"step":"any"},{"key":"c","label":"Cycles","unit":"cycles","value":10,"min":1,"max":10000000,"step":1},{"key":"r","label":"Rating","unit":"%","value":100,"min":0.01,"max":500,"step":"any"},{"key":"a","label":"Basic time allowance","unit":"%","value":15,"min":0,"max":100,"step":"any"}],"method":"Basic seconds = observed seconds ÷ cycles × rating ÷ 100. Standard minutes = basic seconds × (1 + allowance ÷ 100) ÷ 60. Check the factory’s allowance convention before comparing SMVs.","path":"M4 20V5m0 15h17M8 16v-4m5 4V9m5 7V4"},{"slug":"cm","group":"Costing","name":"CM cost","title":"CM cost","short":"BDT per dozen","ref":"costing ie fx","hint":"Enter total shift conversion cost for the same line, including applicable overhead. Supply your agreed exchange rate.","fields":[{"key":"tk","label":"Shift cost","unit":"BDT","value":54000,"min":0.01,"max":100000,"step":"any"},{"key":"q","label":"Good output","unit":"pcs","value":720,"min":1,"max":10000000,"step":1},{"key":"rate","label":"BDT per USD","unit":"৳/$","value":120,"min":0.01,"max":100000,"step":"any"}],"method":"Cut and make cost per dozen = shift conversion cost × 12 ÷ good output. USD = BDT ÷ agreed BDT per USD. Excludes fabric, trims and profit. Example rates are illustrative.","path":"M5 2h14v20H5zM9 7h6M9 12h.3m5.7 0h.3M9 17h.3m5.7 0h.3"},{"slug":"dhu","group":"Quality","name":"Defect rate","title":"Defect rate","short":"DHU & defective units","ref":"quality","hint":"A garment can have multiple defects. Count each affected garment only once.","fields":[{"key":"n","label":"Inspected","unit":"pcs","value":200,"min":1,"max":10000000,"step":1},{"key":"d","label":"Total defects","unit":"faults","value":12,"min":0,"max":10000000,"step":1},{"key":"u","label":"Defective units","unit":"pcs","value":8,"min":0,"max":10000000,"step":1}],"method":"DHU = 100 × defects ÷ inspected units. Defective % = 100 × defective units ÷ inspected units. DHU can exceed 100. These metrics alone do not release a lot.","path":"M3 5l9-3 9 3v6q0 7-9 11-9-4-9-11zM8 11l3 3 5-6"},{"slug":"sampling","group":"Quality","name":"Sample decision","title":"Sample decision","short":"AQL plan check","ref":"sampling iso","hint":"Enter n and Ac from the buyer’s approved single sampling plan for one defect class. The example values are arbitrary.","fields":[{"key":"lot","label":"Lot size","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"n","label":"Sample size (n)","unit":"pcs","value":200,"min":1,"max":10000000,"step":1},{"key":"a","label":"Acceptance (Ac)","unit":"pcs","value":10,"min":0,"max":10000000,"step":1},{"key":"d","label":"Nonconforming","unit":"pcs","value":8,"min":0,"max":10000000,"step":1}],"method":"For a completed random single sample by nonconforming units, accept this class if d ≤ Ac, otherwise reject at Re = Ac + 1. This tool does not select an AQL, inspection level or code letter. Check critical defects, other classes and all buyer rules separately.","path":"M3 5l9-3 9 3v6q0 7-9 11-9-4-9-11zM8 11l3 3 5-6"},{"slug":"exchange","group":"Costing","name":"USD to BDT","title":"USD to BDT","short":"Export proceeds","ref":"fx costing","hint":"Use the bank’s agreed conversion rate. The example rate is illustrative and does not update automatically.","fields":[{"key":"usd","label":"Invoice","unit":"USD","value":17500,"min":0.01,"max":1000000000,"step":"any"},{"key":"rate","label":"BDT per USD","unit":"৳/$","value":120,"min":0.01,"max":100000,"step":"any"},{"key":"fees","label":"Local charges","unit":"BDT","value":1500,"min":0,"max":1000000000,"step":"any"}],"method":"Gross BDT = invoice USD × BDT per USD. Net BDT subtracts the entered local charges only. Confirm the settlement date, rate and other deductions with your bank.","path":"M5 2h14v20H5zM9 7h6M9 12h.3m5.7 0h.3M9 17h.3m5.7 0h.3"},{"slug":"shipment","group":"Packing & export","name":"Shipment check","title":"Shipment check","short":"Over or short delivery","ref":"bd","hint":"Compare packed quantity with buyer-approved lower and upper allowances.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"p","label":"Packed","unit":"pcs","value":4920,"min":0,"max":10000000,"step":1},{"key":"lo","label":"Under-delivery","unit":"%","value":2,"min":0,"max":100,"step":"any"},{"key":"hi","label":"Over-delivery","unit":"%","value":2,"min":0,"max":100,"step":"any"}],"method":"Minimum = ceil(order × (1 − lower % ÷ 100)). Maximum = floor(order × (1 + upper % ÷ 100)). Check sizes, colours, quality and shipping approval separately.","path":"M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5"},{"slug":"cartons","group":"Packing & export","name":"Carton plan","title":"Carton plan","short":"Packing & weight","ref":"bd units","hint":"Use one pack ratio. Include polybags in the packed unit weight and enter empty carton tare.","fields":[{"key":"q","label":"Order quantity","unit":"pcs","value":5000,"min":1,"max":10000000,"step":1},{"key":"p","label":"Units per carton","unit":"pcs","value":48,"min":1,"max":10000000,"step":1},{"key":"g","label":"Packed unit","unit":"g","value":225,"min":0.01,"max":100000,"step":"any"},{"key":"t","label":"Carton tare","unit":"kg","value":0.7,"min":0,"max":100000,"step":"any"}],"method":"Cartons = round pieces ÷ units per carton up. Gross kg = packed units in kg + one tare per carton. Assumes identical cartons including a partial final carton.","path":"M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5"},{"slug":"cbm","group":"Packing & export","name":"Carton CBM","title":"Carton CBM","short":"Export volume","ref":"units bd","hint":"Measure the outside of one packed carton. Use one carton size per calculation.","fields":[{"key":"l","label":"Length","unit":"cm","value":60,"min":0.01,"max":100000,"step":"any"},{"key":"w","label":"Width","unit":"cm","value":40,"min":0.01,"max":100000,"step":"any"},{"key":"h","label":"Height","unit":"cm","value":35,"min":0.01,"max":100000,"step":"any"},{"key":"c","label":"Cartons","unit":"ctns","value":105,"min":1,"max":10000000,"step":1}],"method":"Volume per carton = length × width × height in cm ÷ 1,000,000. Multiply by carton count. Excludes pallet volume, loading gaps and freight rounding.","path":"M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5"}],"groups":["Fabric & yarn","Cutting & trims","Production","Quality","Costing","Packing & export"],"refs":{"mass":["ASTM D3776/D3776M · Fabric mass per unit area","https://store.astm.org/d3776_d3776m-20r25.html"],"grade":["ASTM D5430 · Visual grading of fabrics","https://store.astm.org/standards/d5430"],"wash":["ISO 5077 · Dimensional change after washing and drying","https://www.iso.org/standard/41877.html"],"units":["NIST SP 811 · Unit conversions","https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8"],"tex":["ISO 1144 · Tex system","https://www.iso.org/standard/70774.html"],"ie":["ILO · Garment production, SMV and takt time","https://www.ilo.org/media/420056/download#page=33"],"bd":["Bangladesh SEIP · Apparel Merchandising","https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=95"],"costing":["Bangladesh SEIP · Garment costing","https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=106"],"ship":["ICC · Incoterms® rules for sea transport","https://academy.iccwbo.org/incoterms/article/incoterms-2020-fas-or-fob/"],"coats":["Coats · Thread Consumption Guide","https://www.coats.com/wp-content/uploads/2024/01/Thread-Consumption-Guide_tcm35-166622.pdf#page=2"],"sampling":["NIST · Single sampling plans","https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc23.htm"],"iso":["ISO 2859-1 · Attribute sampling","https://www.iso.org/standard/2859-1"],"fx":["Bangladesh Bank · Exchange rates","https://www.bb.org.bd/en/index.php/econdata/exchangerate"],"quality":["ASQ · Defects per unit and proportions","https://asq.org/quality-resources/quality-glossary"]}};
// Format the file locally. No report is posted to the server.
function encodeReport(rows,width=3){
 if(!Number.isInteger(width)||width<1||width>40)throw Error("Invalid report width");
 if(!Array.isArray(rows)||!rows.length||rows.length>1100)throw Error('Invalid report');
 const cell=v=>{
   if(!['number','string'].includes(typeof v)||String(v).length>4096)throw Error('Invalid cell');
   let s=String(v);
   // Keep numeric deltas intact but never let a text cell become a formula.
   if(/^[\s\u0000-\u001f]*[=+@-]/u.test(s)&&!/^[-+][0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?%?$/.test(s))s="'"+s;
   return '"'+s.replaceAll('"','""')+'"';
 };
 return rows.map(row=>{
   if(!Array.isArray(row)||row.length>width)throw Error('Invalid columns');
   return Array.from({length:width},(_,k)=>cell(row[k]??'')).join(',');
 }).join('\r\n')+'\r\n';
}
(()=>{
'use strict';
const el=id=>document.getElementById(id);
const request = (() => {
'use strict';
const fmt=(n,dp=2)=>n!==0&&Math.abs(n)<.5*10**(-dp)?n.toExponential(3):n.toLocaleString('en-US',{maximumFractionDigits:dp});
// Round display values after removing binary noise near decimal half-cents.
const moneyValue=n=>Math.abs(n)<1e12?Number(n.toPrecision(15)):n;
const cash=n=>'$'+moneyValue(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const close=(n,t)=>n<=t+Number.EPSILON*64*Math.max(1,Math.abs(n),Math.abs(t));
// Subtract decimal percentages before dividing, preserving small retained fractions.
function retained(percent){
 const scale=1e12;
 return (100*scale-Math.round(percent*scale))/(100*scale);
}
const number=(key,label,unit,value,min=0.01,max=100000,step='any')=>({key,label,unit,value,min,max,step});
const pct=(key,label,v,max=100)=>number(key,label,'%',v,0,max);
const cost=(key,label,v)=>number(key,label,'$/pc',v,0,100000);
const result=(title,amount,unit,metrics,status='',ok=true)=>({title,amount,unit,metrics,status,ok});
// Unrounded quantities accompany display strings so conversions never parse rounded text.
const measured=(r,...dimensions)=>({...r,dimensions});
const tools=[
{
 name:'GSM tester',title:'Fabric weight',short:'Swatch test',
 path:'M4 5h16v4M4 5v14h5m11-6v6h-6M8 5v3m4-3v2m4-2v3M4 10h2m-2 4h3 M10 14a5 5 0 1 0 10 0 5 5 0 1 0-10 0M15 14l2-2',
 hint:'Weigh all cut samples together. Enter the area of one swatch and the buyer’s target GSM.',
 fields:[number('mass','Combined weight','g',9.1),number('area','Area per swatch','cm²',100),number('count','Swatches','pcs',5,1,10000,1),number('target','Target weight','GSM',180),pct('tol','Tolerance (±)',5)],
 method:'GSM = total grams × 10,000 ÷ (swatch area in cm² × number of swatches). Use equal-area swatches. A 10 cm × 10 cm square is 100 cm². The target range is inclusive. The comparison uses unrounded values.',
 run({mass,area,count,target,tol}){
  const gsm=mass*10000/(area*count),delta=close(Math.abs(gsm-target),0)?0:(gsm/target-1)*100,ok=close(Math.abs(delta),tol);
  const digits=!ok&&Math.abs(delta)-tol<.005?8:2;
  return measured(result('Average fabric weight',fmt(gsm,digits),'g/m²',[['Mean mass',fmt(mass/count,4)+' g'],['From target',(delta>0?'+':'')+fmt(delta,digits)+'%'],['Accepted GSM',fmt(target*retained(tol))+' – '+fmt(target*(1+tol/100))]],ok?'Within tolerance':'Outside tolerance',ok),[gsm,'GSM'],[mass/count,'g'],[delta,'%'],[[target*retained(tol),target*(1+tol/100)],'GSM']);
 }
},
{
 name:'Fabric faults',title:'4-point inspection',short:'Roll grading',
 path:'M10 4H4v16h16v-6M4 9h5M9 4v8m-5 3h8m3 5v-5M12 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0m7 3 3 3',
 hint:'Enter the inspected length and cuttable width. Enter each fault’s distance from the start of the roll, or use the running yard number. The 4-point cap stays per running yard. Match the limit to your buyer’s area unit.',
 fields:[number('length','Inspected length','yd',100),number('width','Cuttable width','in',60),number('limit','Point limit','pts/100 yd²',40,0)],
 method:'Example 4-point policy for linear defects measured along the longest dimension. Up to 3 in = 1 point, over 3 to 6 = 2, over 6 to 9 = 3, over 9 = 4. Holes up to 1 in = 2, larger = 4. Split continuous defects by affected running yard. Each yard is capped at 4 points. Points per 100 yd² = capped total × 3,600 ÷ (length in yards × width in inches). At or below the limit passes this numerical check only. Confirm the buyer’s rules on holes, critical faults and rejection.',
 run({length,width,limit},rows){
  const yards=new Map();
  for(const row of rows){
    if(row.offset!=null&&row.offset>=length)throw Error('Fault positions must be before the end of the inspected roll.');
    if(row.yard>Math.ceil(length))throw Error('Yard '+row.yard+' is beyond the inspected roll. Update the fault log or roll length.');
    yards.set(row.yard,Math.min(4,(yards.get(row.yard)||0)+points(row)));
  }
  const total=[...yards.values()].reduce((a,b)=>a+b,0),score=3600*total/(length*width),ok=close(score,limit);
  return measured(result('Inspection score',fmt(score,!ok&&score-limit<.005?8:2),'pts / 100 yd²',[['Faults logged',rows.length],['Capped points',total],['Inspected area',fmt(length*width/36)+' yd²']],ok?'Within point limit':'Above point limit',ok),[score,'pts/100 yd²'],null,null,[length*width/36,'yd²']);
 }
},
{
 name:'Wash shrinkage',title:'Dimensional change',short:'Wash test',
 path:'M3 4v16h18V4H3m0 6h18m-14-3h.3M11 7h.3M8 15c3-5 5 5 8 0',
 hint:'Measure between the same marks before and after washing. Negative shrinkage means the fabric grew.',
 fields:[number('lb','Length before','cm',50),number('la','Length after','cm',48),number('wb','Width before','cm',50),number('wa','Width after','cm',49),pct('tol','Allowed change (±)',3)],
 method:'Shrinkage (%) = (before − after) ÷ before × 100. Area shrinkage (%) = (1 − area after ÷ area before) × 100, using the same marked rectangle. The example tolerance applies to the absolute change along each axis, including growth. Use the agreed wash and drying cycle.',
 run({lb,la,wb,wa,tol}){
  const l=100*(lb-la)/lb,w=100*(wb-wa)/wb,worst=Math.max(Math.abs(l),Math.abs(w)),ok=close(worst,tol);
  const digits=!ok&&worst-tol<.005?8:2;
  return measured(result('Largest absolute change',fmt(worst,digits),'%',[['Length shrinkage',fmt(l,digits)+'%'],['Width shrinkage',fmt(w,digits)+'%'],['Area shrinkage',fmt((1-la*wa/(lb*wb))*100)+'%']],ok?'Both axes within limit':'Review dimensions',ok),[worst,'%'],[l,'%'],[w,'%'],[(1-la*wa/(lb*wb))*100,'%']);
 }
},
{
 name:'Roll yield',title:'Fabric roll length',short:'Weight to length',
 path:'M3 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0m5 0h.2M5 11l9-6a5 5 0 0 1 6 8l-9 6m2-4 8 1-7 5-6-1',
 hint:'Use the full open fabric width. For tubular fabric, enter twice the laid-flat width. Exclude packaging from the gross weight.',
 fields:[number('gross','Roll with core','kg',26),number('core','Core weight','kg',1,0),number('width','Open width','cm',160),number('gsm','Fabric weight','GSM',180),pct('loss','Unusable length',2)],
 method:'Net kg = gross kg − core kg. Total metres = net kg × 100,000 ÷ (GSM × width in cm). Usable metres = total metres × (1 − unusable % ÷ 100). One yard equals 0.9144 m. Assumes uniform width and GSM.',
 run({gross,core,width,gsm,loss}){
  if(gross<=core)throw Error('Gross weight must exceed the core weight.');
  const m=(gross-core)*100000/(width*gsm),usable=m*retained(loss);
  return measured(result('Usable length',fmt(usable),'m',[['Net fabric',fmt(gross-core)+' kg'],['Full length',fmt(m)+' m'],['Usable in yards',fmt(usable/.9144)+' yd']]),[usable,'m'],[gross-core,'kg'],[m,'m'],null);
 }
},
{
 name:'Line efficiency',title:'Sewing performance',short:'Time & output',
 path:'M3 3v18h18M8 17v-4m5 4V8m5 9V5M6 8l4-4',
 hint:'Use good pieces and the average time attended per operator, excluding planned breaks. SAM is standard allowed minutes per piece.',
 fields:[number('pcs','Good output','pcs',720,0,1000000,1),number('sam','SAM per piece','min',12),number('people','Operators','people',30,1,10000,1),number('mins','Time per operator','min',480,0.01,1440),number('target','Efficiency target','%',65,0,500)],
 method:'Efficiency = good pieces × SAM ÷ (operators × minutes attended per operator) × 100. The output target is rounded up to the next whole garment. Use the same labour scope for SAM and attended time.',
 run({pcs,sam,people,mins,target}){
  const time=people*mins,eff=pcs*sam/time*100,needed=Math.ceil(Number((time*target/100/sam).toPrecision(14))),ok=close(target,eff);
  return measured(result('Line efficiency',fmt(eff),'%',[['Earned minutes',fmt(pcs*sam)],['Target units',fmt(needed)],['Units short',fmt(Math.max(0,needed-pcs))]],ok?'Target met':'Below target',ok),[eff,'%'],[pcs*sam,'min'],[needed,'pcs'],[Math.max(0,needed-pcs),'pcs']);
 }
},
{
 name:'FOB costing',title:'Garment price estimate',short:'Cost & margin',
 path:'M3 4h10l8 8-9 9-9-9zM8 8h.2M11 14l4-4m-4 0h.1M15 14h.1',
 hint:'Enter component costs in the selected units. Include allowances in fabric cost and origin export charges in other costs. The quote estimates a selling price, not a current market price.',
 fields:[cost('fabric','Fabric',1.84),cost('trim','Trims & packing',.32),cost('cm','Cut & make',.65),cost('wash','Printing & wash',.16),cost('other','Other costs',.18),number('margin','Gross margin','%',10,0,99.99,.01),number('qty','Order size','pcs',5000,1,10000000,1)],
 method:'Estimated FOB per piece = total unit cost ÷ (1 − gross margin % ÷ 100). Margin is a percentage of selling price. Round the quote up to cents before multiplying by quantity. Use FOB for sea or inland waterway transport. Include all costs through loading at the agreed port. Exclude international freight and insurance. Confirm actual terms before quoting.',
 run({fabric,trim,cm,wash,other,margin,qty}){
  const unit=fabric+trim+cm+wash+other;
  if(!unit)throw Error('Enter at least one cost above zero.');
  const cents=quoteCents(unit*100,1,margin);
  if(!Number.isSafeInteger(cents*qty))throw Error('Order value exceeds the safe cent range. Check costs, order size and margin.');
  const price=cents/100;
  return measured(result('FOB per piece',cash(price),'USD',[['Unit cost',cash(unit)],['Gross profit / pc',cash(Math.max(0,price-unit))],['Order value',cash(cents*qty/100)]]),[price,'$/pc'],[unit,'$/pc'],[Math.max(0,price-unit),'$/pc']);
 }
}
];
const refs={
 mass:['ASTM D3776/D3776M · Fabric mass per unit area','https://store.astm.org/d3776_d3776m-20r25.html'],
 grade:['ASTM D5430 · Visual grading of fabrics','https://store.astm.org/standards/d5430'],
 wash:['ISO 5077 · Dimensional change after washing and drying','https://www.iso.org/standard/41877.html'],
 units:['NIST SP 811 · Unit conversions','https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8'],
 tex:['ISO 1144 · Tex system','https://www.iso.org/standard/70774.html'],
 ie:['ILO · Garment production, SMV and takt time','https://www.ilo.org/media/420056/download#page=33'],
 bd:['Bangladesh SEIP · Apparel Merchandising','https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=95'],
 costing:['Bangladesh SEIP · Garment costing','https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=106'],
 ship:['ICC · Incoterms® rules for sea transport','https://academy.iccwbo.org/incoterms/article/incoterms-2020-fas-or-fob/'],
 coats:['Coats · Thread Consumption Guide','https://www.coats.com/wp-content/uploads/2024/01/Thread-Consumption-Guide_tcm35-166622.pdf#page=2'],
 sampling:['NIST · Single sampling plans','https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc23.htm'],
 iso:['ISO 2859-1 · Attribute sampling','https://www.iso.org/standard/2859-1'],
 fx:['Bangladesh Bank · Exchange rates','https://www.bb.org.bd/en/index.php/econdata/exchangerate'],
 quality:['ASQ · Defects per unit and proportions','https://asq.org/quality-resources/quality-glossary']
};
const textile='Fabric & yarn',cut='Cutting & trims',production='Production',quality='Quality',money='Costing',logistics='Packing & export';
const groups=[textile,cut,production,quality,money,logistics];
const shapes=['M3 6h18v12H3zM7 6v4m5-4v3m5-3v4','M9 9l12 10M9 15L21 5M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0','M4 20V5m0 15h17M8 16v-4m5 4V9m5 7V4','M3 5l9-3 9 3v6q0 7-9 11-9-4-9-11zM8 11l3 3 5-6','M5 2h14v20H5zM9 7h6M9 12h.3m5.7 0h.3M9 17h.3m5.7 0h.3','M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5'];
[['gsm',textile,'mass'],['four-point',quality,'grade units'],['shrinkage',quality,'wash'],['roll-length',textile,'mass units'],['efficiency',production,'ie'],['fob',money,'costing ship']].forEach(([slug,group,ref],i)=>Object.assign(tools[i],{slug,group,ref}));
const n=number,integer=(k,l,u,v,min=1)=>n(k,l,u,v,min,10000000,1),qty=()=>integer('q','Order quantity','pcs',5000),extra=()=>pct('e','Extra on net',5);
const up=x=>Math.ceil(+x.toPrecision(14)),down=x=>Math.floor(+x.toPrecision(14));
// Margin steps are 0.01%. Subtract integer basis points to avoid cancellation
// near 100% before applying the final upward rounding to US cents.
const quoteCents=(totalCents,quantity,margin)=>up(totalCents*10000/(quantity*(10000-Math.round(margin*100))));
function add(slug,group,name,short,ref,hint,fields,method,run){
 tools.push({slug,group,name,title:name,short,ref,hint,fields,method,run,path:shapes[groups.indexOf(group)]});
}
add('booking',textile,'Fabric booking','Knit consumption','bd mass','Enter the net body weight per garment. Book rib and trims separately.',[qty(),n('g','Net per piece','g',200),extra()],
'Net kg = pieces × grams per piece ÷ 1,000. Add the entered percentage of net weight. Round the order up to whole kg. If waste is measured as a fraction of input, use the process yield tool instead.',
({q,g,e})=>{const kg=q*g/1000;return measured(result('Book quantity',fmt(up(kg*(1+e/100))),'kg',[['Net',fmt(kg)+' kg'],['Extra',fmt(kg*e/100)+' kg'],['Net per dozen',fmt(g*.012,4)+' kg']]),[up(kg*(1+e/100)),'kg'],[kg,'kg'],[kg*e/100,'kg'],[g*.012,'kg'])});
add('yarn-count',textile,'Yarn count','Tex, denier, Ne & Nm','tex units','Use the measured mass and length of the same yarn specimen.',[n('w','Yarn mass','g',20,.0001),n('l','Specimen length','m',1000)],
'Tex = grams × 1,000 ÷ metres. Denier = 9 × tex. Nm = metres per gram. English cotton count Ne = 453.59237 × Nm ÷ (840 × 0.9144), using 840-yard hanks per pound.',
({w,l})=>measured(result('Linear density',fmt(1000*w/l,4),'tex',[['Denier',fmt(9000*w/l,4)],['Metric Nm',fmt(l/w,4)],['Cotton Ne',fmt(453.59237*l/(840*.9144*w),4)]]),[1000*w/l,'tex']));
add('roll-mass',textile,'Roll weight','Length to weight','units mass','Use open width, including both layers for flattened tubular fabric.',[n('l','Roll length','yd',100),n('w','Open width','in',60),n('g','Fabric weight','GSM',180)],
'Area in m² = length in yards × 0.9144 × width in inches × 0.0254. Multiply by GSM and divide by 1,000 for kg. Fabric only, excluding the core.',
({l,w,g})=>{let a=l*.9144*w*.0254;return measured(result('Fabric mass',fmt(a*g/1000,4),'kg',[['Area',fmt(a)+' m²'],['Length',fmt(l*.9144)+' m'],['Width',fmt(w*2.54)+' cm']]),[a*g/1000,'kg'],[a,'m²'],[l*.9144,'m'],[w*2.54,'cm'])});
add('yield',textile,'Process yield','Input loss to output','bd','Work backwards from finished fabric to estimate input weight. Enter losses for successive stages.',[n('kg','Finished target','kg',1000),pct('a','First stage loss',5,99.99),pct('b','Second stage loss',2,99.99)],
'Each loss is a percentage of that stage’s input. Initial input = required output divided by both retained fractions. Assumes no weight gain or additions.',
({kg,a,b})=>{let r=retained(a)*retained(b);return measured(result('Input required',fmt(kg/r,4),'kg',[['Yield',fmt(r*100)+'%'],['After stage one',fmt(kg/retained(b))+' kg'],['Loss',fmt(kg/r-kg)+' kg']]),[kg/r,'kg'],[r*100,'%'],[kg/retained(b),'kg'],[kg/r-kg,'kg'])});
add('marker',cut,'Marker efficiency','Pattern utilisation','ie units','Use the combined area of all pattern pieces on one marker.',[n('l','Marker length','m',5),n('w','Usable width','cm',150),n('p','Pattern area','m²',6)],
'Efficiency = 100 × pattern area ÷ marker rectangle area. Excludes end losses, selvedges beyond usable width and rejected panels.',
({l,w,p})=>{let a=l*w/100;if(!close(p,a))throw Error('Pattern area cannot exceed the marker area.');if(close(a,p))a=p;return measured(result('Marker efficiency',fmt(100*p/a),'%',[['Marker area',fmt(a)+' m²'],['Unused',fmt(a-p)+' m²'],['Waste',fmt(100*(1-p/a))+'%']]),[100*p/a,'%'],[a,'m²'],[a-p,'m²'],[100*(1-p/a),'%'])});
add('woven',cut,'Woven booking','Length per dozen','bd units','Use a complete marker for the approved size ratio. This is an average consumption estimate.',[qty(),n('l','Marker length','m',8),integer('p','Pieces per marker','pcs',5),extra()],
'Metres per piece = marker length ÷ complete garments per marker. Divide by 0.9144 for yards and multiply by order quantity with an allowance on net. Round booking up to whole yards. Confirm full lays separately.',
({q,l,p,e})=>{let y=l/p/.9144;return measured(result('Estimated booking',fmt(up(q*y*(1+e/100))),'yd',[['Net per piece',fmt(y,4)+' yd'],['Net per dozen',fmt(y*12)+' yd'],['Net total',fmt(q*l/p)+' m']]),[up(q*y*(1+e/100)),'yd'],[y,'yd'],[y*12,'yd'],[q*l/p,'m'])});
add('lay',cut,'Cutting plan','Plies & lays','ie bd','For one fabric, colour and fixed size ratio. Check size-level shortages before cutting.',[qty(),integer('p','Pieces per ply','pcs',6),integer('h','Maximum plies','plies',80),n('l','Length per ply','m',8.6)],
'Round quantity divided by pieces per ply up to full plies. Round plies divided by maximum stack height up to full lays. Assumes a shorter final stack and no end loss.',
({q,p,h,l})=>{let a=up(q/p);return measured(result('Lays required',fmt(up(a/h)),'lays',[['Total plies',a],['Gross cut',fmt(a*p)+' pcs'],['Fabric',fmt(a*l)+' m']]),null,null,[a*p,'pcs'],[a*l,'m'])});
add('thread',cut,'Sewing thread','Seam to cones','coats bd','Use one stitch class and thread type. Measure all thread removed from a test seam. Repeat for other seams and colours.',[qty(),n('s','Test seam','cm',10),n('t','Thread removed','cm',25),n('m','Seam per piece','m',5),pct('e','Extra on net',10),n('c','Cone length','m',5000)],
'Thread ratio = removed thread ÷ test seam length. Multiply by seam length per piece, quantity and allowance factor. Round total length divided by metres per cone up to a whole cone. Confirm needle and looper splits for different threads.',
({q,s,t,m,e,c})=>{let per=t/s*m*(1+e/100);return measured(result('Cones to order',fmt(up(q*per/c)),'cones',[['Ratio',fmt(t/s,4)],['Per piece',fmt(per,4)+' m'],['Total',fmt(q*per)+' m']]),null,null,[per,'m'],[q*per,'m'])});
add('trims',cut,'Trim booking','Buttons, labels & packs','bd','One trim, colour and size at a time. Include spare buttons in the per-piece quantity.',[qty(),integer('t','Items per piece','pcs',6),extra(),integer('p','Supplier pack','pcs',144),integer('s','Usable stock','pcs',0,0)],
'Order items = max(0, rounded-up requirement with extra − stock). Round up to complete packs. One gross is 144 items.',
({q,t,e,p,s})=>{let need=up(q*t*(1+e/100)),packs=up(Math.max(0,need-s)/p);return measured(result('Supplier packs',fmt(packs),'packs',[['Required',fmt(need)],['Order items',fmt(packs*p)],['Gross ordered',fmt(packs*p/144,3)]]),null,[need,'pcs'],[packs*p,'pcs'])});
const people=()=>integer('p','Operators','people',30), shift=()=>n('m','Time per shift','min',480,.01,1440),sam=()=>n('s','Garment SMV','min',12);
add('capacity',production,'Line capacity','Output & lead time','ie','Use one line, one shift per day and an expected working efficiency. This estimate pools labour. Use the Operation Bulletin to check individual stations.',[qty(),people(),shift(),sam(),n('eff','Efficiency','%',65,.01,500)],
'Finished units per shift = floor(operators × minutes × efficiency ÷ 100 ÷ SMV). Round order divided by whole shift output up to working days. Excludes learning curves, holidays and external delays.',
({q,p,m,s,eff})=>{let a=p*m*eff/100/s,b=down(a);if(!b)throw Error('Less than one whole garment per shift. Adjust the production plan.');return measured(result('Planned output',fmt(b),'pcs / shift',[['Hourly average',fmt(a*60/m)],['Working days',up(q/b)],['Labour minutes',fmt(p*m)]]),[b,'pcs/shift'],[a*60/m,'pcs/h'],null,[p*m,'min'])});
add('smv',production,'SMV study','Cycle time & rating','ie','Enter total observed time for repeated cycles of one operation. Allowance is applied to basic time.',[n('t','Observed total','sec',300),integer('c','Cycles','cycles',10),n('r','Rating','%',100,.01,500),pct('a','Basic time allowance',15)],
'Basic seconds = observed seconds ÷ cycles × rating ÷ 100. Standard minutes = basic seconds × (1 + allowance ÷ 100) ÷ 60. Check the factory’s allowance convention before comparing SMVs.',
({t,c,r,a})=>{let b=t/c*r/100;return measured(result('Standard time',fmt(b*(1+a/100)/60,5),'min',[['Mean cycle',fmt(t/c)+' s'],['Basic time',fmt(b)+' s'],['Allowance',fmt(b*a/100)+' s']]),[b*(1+a/100)/60,'min'],[t/c,'sec'],[b,'sec'],[b*a/100,'sec'])});
add('cm',money,'CM cost','BDT per dozen','costing ie fx','Enter total shift conversion cost for the same line, including applicable overhead. Supply your agreed exchange rate.',[n('tk','Shift cost','BDT',54000),integer('q','Good output','pcs',720),n('rate','BDT per USD','৳/$',120)],
'Cut and make cost per dozen = shift conversion cost × 12 ÷ good output. USD = BDT ÷ agreed BDT per USD. Excludes fabric, trims and profit. Example rates are illustrative.',
({tk,q,rate})=>measured(result('CM per dozen',fmt(tk*12/q,4),'BDT',[['BDT per piece',fmt(tk/q,4)],['USD per dozen',cash(tk*12/q/rate)],['USD per piece',cash(tk/q/rate)]]),[tk*12/q,'BDT/dz']));
add('dhu',quality,'Defect rate','DHU & defective units','quality','A garment can have multiple defects. Count each affected garment only once.',[integer('n','Inspected','pcs',200),integer('d','Total defects','faults',12,0),integer('u','Defective units','pcs',8,0)],
'DHU = 100 × defects ÷ inspected units. Defective % = 100 × defective units ÷ inspected units. DHU can exceed 100. These metrics alone do not release a lot.',
({n,d,u})=>{if(u>n||u>d||(!u&&d))throw Error('Check that affected units do not exceed inspected units or defects. A defect needs an affected unit.');return measured(result('Defects per hundred units',fmt(d*100/n),'DHU',[['Defective',fmt(u*100/n)+'%'],['Defects per unit',fmt(d/n,4)],['Unaffected',n-u]]),null,[u*100/n,'%'],null,[n-u,'pcs'])});
add('sampling',quality,'Sample decision','AQL plan check','sampling iso','Enter n and Ac from the buyer’s approved single sampling plan for one defect class. The example values are arbitrary.',[integer('lot','Lot size','pcs',5000),integer('n','Sample size (n)','pcs',200),integer('a','Acceptance (Ac)','pcs',10,0),integer('d','Nonconforming','pcs',8,0)],
'For a completed random single sample by nonconforming units, accept this class if d ≤ Ac, otherwise reject at Re = Ac + 1. This tool does not select an AQL, inspection level or code letter. Check critical defects, other classes and all buyer rules separately.',
({lot,n,a,d})=>{if(n>lot||a>=n||d>n)throw Error('Sample must fit the lot. Ac must be below n and observed units cannot exceed n.');return measured(result('Single-sample result',d<=a?'Accept':'Reject','',[['Rejection (Re)',a+1],['Observed',d],['Nonconforming',fmt(d/n*100)+'%']],'One class only',d<=a),null,[a+1,'pcs'],[d,'pcs'],[d/n*100,'%'])});
add('exchange',money,'USD to BDT','Export proceeds','fx costing','Use the bank’s agreed conversion rate. The example rate is illustrative and does not update automatically.',[n('usd','Invoice','USD',17500,.01,1e9),n('rate','BDT per USD','৳/$',120),n('fees','Local charges','BDT',1500,0,1e9)],
'Gross BDT = invoice USD × BDT per USD. Net BDT subtracts the entered local charges only. Confirm the settlement date, rate and other deductions with your bank.',
({usd,rate,fees})=>measured(result('Net proceeds',fmt(usd*rate-fees),'BDT',[['Gross BDT',fmt(usd*rate)],['Charges',fmt(fees)],['Effective BDT / USD',fmt((usd*rate-fees)/usd,4)]]),[usd*rate-fees,'BDT'],[usd*rate,'BDT'],[fees,'BDT']));
add('shipment',logistics,'Shipment check','Over or short delivery','bd','Compare packed quantity with buyer-approved lower and upper allowances.',[qty(),integer('p','Packed','pcs',4920,0),pct('lo','Under-delivery',2),pct('hi','Over-delivery',2)],
'Minimum = ceil(order × (1 − lower % ÷ 100)). Maximum = floor(order × (1 + upper % ÷ 100)). Check sizes, colours, quality and shipping approval separately.',
({q,p,lo,hi})=>{let min=q-down(q*lo/100),max=q+down(q*hi/100),ok=p>=min&&p<=max;return measured(result('Shipment variance',fmt(100*(p-q)/q),'%',[['Difference',fmt(p-q)+' pcs'],['Minimum',fmt(min)],['Maximum',fmt(max)]],ok?'Within range':'Outside range',ok),[100*(p-q)/q,'%'],[p-q,'pcs'],[min,'pcs'],[max,'pcs'])});
add('cartons',logistics,'Carton plan','Packing & weight','bd units','Use one pack ratio. Include polybags in the packed unit weight and enter empty carton tare.',[qty(),integer('p','Units per carton','pcs',48),n('g','Packed unit','g',225),n('t','Carton tare','kg',.7,0)],
'Cartons = round pieces ÷ units per carton up. Gross kg = packed units in kg + one tare per carton. Assumes identical cartons including a partial final carton.',
({q,p,g,t})=>{let c=up(q/p);return measured(result('Cartons required',fmt(c),'ctns',[['Final carton',q%p||p],['Net units',fmt(q*g/1000)+' kg'],['Gross shipment',fmt(q*g/1000+c*t)+' kg']]),null,[q%p||p,'pcs'],[q*g/1000,'kg'],[q*g/1000+c*t,'kg'])});
add('cbm',logistics,'Carton CBM','Export volume','units bd','Measure the outside of one packed carton. Use one carton size per calculation.',[n('l','Length','cm',60),n('w','Width','cm',40),n('h','Height','cm',35),integer('c','Cartons','ctns',105)],
'Volume per carton = length × width × height in cm ÷ 1,000,000. Multiply by carton count. Excludes pallet volume, loading gaps and freight rounding.',
({l,w,h,c})=>{let a=l*w*h/1e6;return measured(result('Total volume',fmt(a*c,6),'m³',[['Per carton',fmt(a,6)+' m³'],['Litres',fmt(a*c*1000)],['Cubic feet',fmt(a*c/.3048**3)]]),[a*c,'m³'],[a,'m³'])});

function points({kind,size}){return kind==='hole'?(size<=1?2:4):size<=3?1:size<=6?2:size<=9?3:4}

const orderRules={"qty": [1.0, 999999.0, 1.0], "grams": [0.01, 5000.0, 0.01], "q0": [0.0, 100000.0, 1.0], "g0": [1.0, 5000.0, 0.01], "q1": [0.0, 100000.0, 1.0], "g1": [1.0, 5000.0, 0.01], "q2": [0.0, 100000.0, 1.0], "g2": [1.0, 5000.0, 0.01], "q3": [0.0, 100000.0, 1.0], "g3": [1.0, 5000.0, 0.01], "q4": [0.0, 100000.0, 1.0], "g4": [1.0, 5000.0, 0.01], "extra": [0.0, 100.0, 0.01], "rib": [0.0, 500.0, 0.01], "ribExtra": [0.0, 100.0, 0.01], "width": [1.0, 600.0, 0.01], "gsm": [1.0, 2000.0, 0.01], "roll": [0.01, 2000.0, 0.01], "rate": [0.0, 100000.0, 0.01], "ribRate": [0.0, 100000.0, 0.01], "trim": [0.0, 100000.0, 0.01], "cm": [0.0, 100000.0, 0.01], "printRate": [0.0, 100000.0, 0.01], "other": [0.0, 100000.0, 0.01], "margin": [0.0, 99.99, 0.01], "fx": [0.01, 100000.0, 0.0001], "operators": [1.0, 10000.0, 1.0], "minutes": [1.0, 1440.0, 1.0], "sam": [0.01, 1440.0, 0.01], "eff": [0.01, 300.0, 0.01], "days": [1.0, 10000.0, 1.0], "output": [0.0, 999999.0, 1.0], "pack": [1.0, 99999.0, 1.0], "weight": [0.01, 50000.0, 0.01], "tare": [0.0, 500.0, 0.01], "length": [0.01, 1000.0, 0.01], "breadth": [0.01, 1000.0, 0.01], "height": [0.01, 1000.0, 0.01]};
const pretty=(n,digits=2)=>fmt(n,digits);
 const orderMoney=(n,symbol='$')=>symbol+moneyValue(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const continuous=new Set('grams g0 g1 g2 g3 g4 rib width gsm roll rate ribRate trim cm printRate other minutes sam weight tare length breadth height'.split(' '));
function orderCalc(data,sized,approval,fabricReady){
 const get=k=>data[k];
 for(const [key,[min,max,step]] of Object.entries(orderRules)){
  if(sized?['qty','grams'].includes(key):/^[qg][0-4]$/.test(key))continue;
  validate(data[key],min,max,continuous.has(key)?'any':step);
 }
   let q=0,net=0;
   if(sized){
     for(let i=0;i<5;i++){q+=get('q'+i);net+=get('q'+i)*get('g'+i)}
   }else{q=get('qty');net=q*get('grams')}
   if(!q)throw Error('Enter a quantity for at least one size.');
   if(get('output')>q)throw Error('Completed pieces cannot exceed the order.');
   // Preserve converted dimensions and unit rates until the actual booking and quote.
   const book=up(net*(1+get('extra')/100)/1000);
   const ribBook=up(q*get('rib')*(1+get('ribExtra')/100)/1000);
   const costCents=(book*get('rate')+ribBook*get('ribRate')+q*['trim','cm','printRate','other'].reduce((a,k)=>a+get(k),0))*100;
   if(!costCents)throw Error('Enter at least one cost to estimate the quote.');
   const priceCents=quoteCents(costCents,q,get('margin'));
   const totalCents=priceCents*q,price=priceCents/100,amount=totalCents/100;
   if(!Number.isSafeInteger(totalCents)||amount*get('fx')>1e13)throw Error('Order value exceeds the accurate currency range. Check costs, margin and exchange rate.');
   const capacity=down(get('operators')*get('minutes')*get('eff')/(100*get('sam')));
   if(capacity<1)throw Error('The line cannot finish a piece in one shift. Check SMV and attended time.');
   const shifts=Math.ceil((q-get('output'))/capacity),balance=get('days')-shifts;
   const boxes=Math.ceil(q/get('pack')),gross=q*get('weight')/1000+boxes*get('tare');
   const cbm=boxes*get('length')*get('breadth')*get('height')/1e6;
   const vals={
     pieces:pretty(q),price:orderMoney(price),book:pretty(book)+' kg',ribBook:pretty(ribBook)+' kg',totalBook:pretty(book+ribBook)+' kg',
     meters:pretty(book*100000/get('width')/get('gsm'))+' m',rolls:pretty(up(book/get('roll'))),
     cost:orderMoney(costCents/100),unit:orderMoney(costCents/(100*q)),profit:orderMoney(Math.max(0,price-costCents/(100*q))),
     dollars:orderMoney(amount),taka:orderMoney(amount*get('fx'),'৳'),capacity:pretty(capacity)+' pcs',shifts:pretty(shifts),
     balance:pretty(balance),boxes:pretty(boxes),last:pretty(q%get('pack')||get('pack'))+' pcs',gross:pretty(gross)+' kg',cube:pretty(cbm,6)+' m³'
   };
   const hold=!approval||!fabricReady;
   const status=(hold?'Hold cutting. '+(!approval?'Sample approval pending. ':'')+(!fabricReady?'Fabric clearance pending. ':''):'Sample and fabric cleared. ')+(balance<0?'Short by '+(-balance)+' shift'+(balance===-1?'':'s')+'.':'Capacity covers remaining pieces.');

 const dimensions={pieces:[q,'pcs'],price:[price,'$/pc'],book:[book,'kg'],ribBook:[ribBook,'kg'],totalBook:[book+ribBook,'kg'],meters:[book*100000/get('width')/get('gsm'),'m'],unit:[costCents/(100*q),'$/pc'],profit:[Math.max(0,price-costCents/(100*q)),'$/pc'],capacity:[capacity,'pcs/shift'],last:[q%get('pack')||get('pack'),'pcs'],gross:[gross,'kg'],cube:[cbm,'m³']};
 return {vals,status,hold:hold||balance<0,dimensions};
}

// One dedicated station per assigned worker. Keep unrounded SMVs throughout.
function operationBulletin(data){
  const check=(value,min,max,int,label)=>{
    if(!Number.isFinite(value)||value<min||value>max||(int&&!Number.isInteger(value)))
      throw Error(label+' must be '+(int?'a whole number ':'')+'between '+min+' and '+max+'.');
    return value;
  };
  const {shift,breaks,efficiency,target,order,actual,paid,basis,ops}=data;
  check(shift,1,1440,true,'Shift minutes');
  check(breaks,0,shift-1,true,'Break minutes');
  check(efficiency,0.01,300,false,'Planned efficiency');
  check(target,1,10000000,true,'Shift target');
  check(order,1,100000000,true,'Order size');
  check(actual,0,10000000,true,'Actual output');
  check(paid,0,10000000,false,'Cost per person');
  if(!['basic','standard'].includes(basis))throw Error('Choose an allowance basis.');
  if(!Array.isArray(ops)||!ops.length||ops.length>150)throw Error('Use 1 to 150 operations.');
  const net=shift-breaks, factor=efficiency/100, available=net*factor;
  const clean=x=>Number(x.toPrecision(14));
  const ceil=x=>Math.ceil(clean(x)), floor=x=>Math.floor(clean(x));
  const lines=ops.map((op,index)=>{
    if(!op||typeof op!=='object')throw Error('Missing operation.');
    const valid=(k,a,b,int=false)=>check(op[k],a,b,int,'Operation '+(index+1)+' · '+k);
    const staff=valid('staff',0,10000,true);
    if(typeof op.manual!=='boolean')throw Error('Specify the station type.');
    let smv,cycle=null,basic=null;
    if(op.mode==='smv'){
      smv=valid('smv',.0001,1440);
    }else if(op.mode==='study'){
      cycle=valid('seconds',.001,864000)/valid('cycles',1,10000,true);
      const allowance=valid('allowance',0,basis==='basic'?100:99.99);
      basic=cycle*valid('rating',.01,500)/100*valid('repeat',1,1000,true)/60;
      smv=basis==='basic'?basic*(1+allowance/100):basic/retained(allowance);
      check(smv,.0001,1440,false,'Operation '+(index+1)+' · calculated SMV');
    }else throw Error('Choose time study or approved SMV.');
    const demand=target*smv/available,required=ceil(demand),capacity=available*staff/smv;
    if(!Number.isSafeInteger(required))throw Error('Required staffing exceeds the calculation range. Check the target and efficiency.');
    return {cycle,basic,smv,staff,manual:op.manual,demand,required,gap:required-staff,
      singleFull:60/smv,singlePlanned:60*factor/smv,hourly:60*factor*staff/smv,capacity,shift:floor(capacity),load:staff?demand/staff*100:null};
  });
  const sum=(key,rows=lines)=>rows.reduce((acc,row)=>acc+row[key],0);
  if(!Number.isSafeInteger(sum('required')))throw Error('Required staffing exceeds the calculation range. Check the target and efficiency.');
  const helpers=lines.filter(row=>row.manual),staff=sum('staff'),smv=sum('smv');
  const limit=Math.min(...lines.map(row=>row.capacity));
  const bottlenecks=lines.flatMap((row,i)=>clean(row.capacity)===clean(limit)?[i]:[]);
  const capacity=floor(limit),pooled=staff*available/smv;
  const labour=staff*paid;
  const schedule=[];
  for(let end=0;end<net;end+=60){
    const stop=Math.min(end+60,net);
    schedule.push({start:end,end:stop,goal:floor(target*stop/net)-floor(target*end/net),
      cumulative:floor(target*stop/net),possible:floor(limit*stop/net)});
  }
  return {net,staff,helpers:sum('staff',helpers),machines:staff-sum('staff',helpers),
    required:sum('required'),requiredHelpers:sum('required',helpers),requiredMachines:sum('required')-sum('required',helpers),
    short:sum('gap',lines.filter(l=>l.gap>0)),pooledStaff:ceil(target*smv/available),
    smv,bottlenecks,lines,capacity,pooled:floor(pooled),balance:pooled?Math.min(100,100*limit/pooled):null,
    targetHour:target*60/net,takt:net*60/target,pitch:available/target,
    capacityHour:limit*60/net,shifts:capacity?ceil(order/capacity):null,
    actualEfficiency:staff?actual*smv/(staff*net)*100:null,attainment:actual/target*100,
    labour,unitCost:capacity?labour/capacity:null,schedule};
}

// Commercial assumptions are supplied by the visitor. Labels stay in the browser.
function garmentCost({qty,fx,margin,commission,lines}){
  validate(qty,1,10000000,1);
  validate(fx,.01,100000,'any');
  for(const p of [margin,commission])validate(p,0,99.99,.01);
  const deductions=Math.round(margin*100)+Math.round(commission*100);
  if(deductions>=10000)throw Error('Margin and commission together must be below 100%.');
  if(!Array.isArray(lines)||lines.length<1||lines.length>40)throw Error('Use 1 to 40 cost lines.');
  const items=lines.map(({basis,use,extra,rate,currency})=>{
    if(!['kg','pc','dz','lot'].includes(basis)||!['USD','BDT'].includes(currency))throw Error('Check the rate unit.');
    validate(use,0,1000000,'any');validate(rate,0,10000000,'any');validate(extra,0,100,'any');
    const gross=use*(1+extra/100)*(basis==='lot'?1:qty);
    const units=basis==='kg'?up(gross/1000):basis==='dz'?gross/12:gross;
    const usd=units*rate/(currency==='BDT'?fx:1);
    return {units,usd,per:usd/qty};
  });
  const total=items.reduce((s,i)=>s+i.usd,0);
  if(!total)throw Error('Enter a non-zero cost to prepare a quote.');
  const price=quoteCents(total*100,qty,deductions/100)/100;
  const sales=Number((price*qty).toFixed(2));
  if(sales>1e10||sales*fx>1e12)throw Error('Order amount is too large. Check units and rates.');
  const fee=sales*commission/100,profit=sales-fee-total;
  return {items,total,price,sales,fee,profit:Math.max(0,profit),per:total/qty,bdt:sales*fx};
}

function validate(value,min,max,step){
 if(!Number.isFinite(value)||value<min||value>max)throw Error('Please enter valid numbers within the displayed range.');
 if(step===1&&!Number.isInteger(value))throw Error('Enter a whole number.');
 if(step!=='any'&&Math.abs(value/step-Math.round(value/step))>1e-6)throw Error('Check the number of decimal places.');
}
function calculate(body){
 if(!body||typeof body!=='object')throw Error('Expected an order or a calculator selection.');
 const {tool,data,faults=[]}=body;
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Missing inputs.');
 if(tool==='costing')return garmentCost(data);
 if(tool==='bulletin')return operationBulletin(data);
 if(tool==='order'){
   const {sized,approval,fabricReady}=body;
   if([sized,approval,fabricReady].some(v=>typeof v!=='boolean'))throw Error('Invalid order settings.');
   return orderCalc(data,sized,approval,fabricReady);
 }
 const t=tools.find(v=>v.slug===tool);
 if(!t)throw Error('Unknown calculator.');
 for(const f of t.fields)validate(data[f.key],f.min,f.max,f.step);
 if(!Array.isArray(faults)||faults.length>1000)throw Error('Enter up to 1,000 faults per inspection.');
 for(const fault of faults){
   if(!fault||!['hole','linear'].includes(fault.kind))throw Error('Choose a fault type.');
   if(fault.offset!=null){
     validate(fault.offset,0,100000,'any');
     fault.yard=down(fault.offset)+1;
   }
   validate(fault.yard,1,100000,1);
   validate(fault.size,.01,1000,'any');
 }
 return {...t.run(data,faults),scores:faults.map(points)};
}

return async function request(payload) {
  const copy=JSON.parse(JSON.stringify(payload));
  return JSON.parse(JSON.stringify(calculate(copy)));
};
})();
function retryButton(container,retry){
 const button=document.createElement('button');button.textContent='Retry';button.type='button';button.className='retry';button.onclick=retry;
 container.append(' ',button);
}
// Scale factors are expressed in a single reference unit for each dimension.
const length={mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,yd:.9144};
const mass={mg:.001,g:1,kg:1000,t:1e6,oz:28.349523125,lb:453.59237};
const duration={sec:1,min:60,h:3600};
const quantities={pcs:1,dz:12,gross:144};
const dim={
 Share:{'%':1,ratio:100,'‰':.1},
 Invoice:{USD:1,'US ¢':.01,'k USD':1000},
 Length:length,
 Area:{'mm²':1e-6,'cm²':1e-4,'m²':1,'in²':.0254**2,'ft²':.3048**2,'yd²':.9144**2},
 Weight:mass,
 'Fabric weight':{GSM:1,'oz/yd²':mass.oz/.9144**2,'oz/ft²':mass.oz/.3048**2,'g/yd²':1/.9144**2,'kg/m²':1000},
 Volume:{'m³':1,L:.001,'cm³':1e-6,'in³':.0254**3,'ft³':.3048**3,'yd³':.9144**3},
 Time:duration,
 Quantity:quantities,
 'Point density':{'pts/100 yd²':1/.9144**2,'pts/100 m²':1,'pts/100 ft²':1/.3048**2},
 'Yarn count':{tex:1,dtex:.1,den:1/9,ktex:1000,Nm:1000,Ne:453.59237*1000/(840*.9144)},
 'Unit price':{'$/pc':1,'$/dz':1/12,'¢/pc':.01,'$/gross':1/144},
 'Fabric price':{'$/kg':1,'$/lb':1000/mass.lb,'$/oz':1000/mass.oz,'$/g':1000,'$/t':.001},
 'Unit cost':{'BDT/dz':1/12,'BDT/pc':1,'BDT/gross':1/144},
 Proceeds:{BDT:1,'lakh BDT':1e5,'crore BDT':1e7},
 'Unit weight':{'g/pc':1,'kg/pc':1000,'oz/pc':mass.oz,'lb/pc':mass.lb,'kg/dz':1000/12,'lb/dz':mass.lb/12},
 'Cycle time':{'sec/pc':1,'min/pc':60,'h/pc':3600},
 'Fault position':{'Yard #':.9144,...length}
};
const dimensions=new Map();
for(const [name,units] of Object.entries(dim))if(name!=='Fault position')for(const key of Object.keys(units))dimensions.set(key,name);
const normal=(n)=>Number.isFinite(n)?Number(n.toPrecision(14)):n;
function convert(n,from,to,group){
 if(from===to||!Number.isFinite(n))return n;
 const table=dim[group];
 const inverse=u=>group==='Yarn count'&&['Nm','Ne'].includes(u);
 const reference=inverse(from)?table[from]/n:n*table[from];
 return normal(inverse(to)?table[to]/reference:reference/table[to]);
}
let preset='default';
const selections=new Map(),bindings=new WeakMap();
function preferred(group,base){
 if(preset==='default')return base;
 const imperial=preset==='imperial';
 if(group==='Fault position')return imperial?'yd':'m';
 if(group==='Length'){
   if(imperial)return ['cm','mm','in'].includes(base)?'in':'yd';
   return ['cm','mm','in'].includes(base)?'cm':'m';
 }
 return ({
  Area:imperial?(base==='cm²'?'in²':'yd²'):(base==='cm²'?'cm²':'m²'),
  Weight:imperial?(base==='g'?'oz':'lb'):base,
  'Fabric weight':imperial?'oz/yd²':'GSM',
  'Unit weight':imperial?'oz/pc':'g/pc',
  'Fabric price':imperial?'$/lb':'$/kg',
  'Point density':imperial?'pts/100 yd²':'pts/100 m²',
  Volume:imperial?'ft³':'m³'
 })[group]||base;
}
function makeMenu(group,label){
 const select=document.createElement('select');
 select.className='unit-choice';
 select.setAttribute('aria-label',label);
 for(const key of Object.keys(dim[group]))select.append(new Option(key,key));
 select.addEventListener('input',e=>e.stopPropagation());
 return select;
}
function indicate(){
 document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(!selections.size&&b.dataset.preset===preset)));
 el('unit-note').textContent=selections.size?'Custom units · Choose a preset to apply it everywhere.':'Switching units converts the values you entered.';
}
function formatEntry(n){return Number.isFinite(n)?String(Number(n.toPrecision(11))):''}
function unitOf(input){return bindings.get(input)?.unit||input.nextElementSibling.textContent}
function read(input){
 const state=bindings.get(input);
 if(!state)return input.valueAsNumber;
 if(state.shown!==input.value){
  state.shown=input.value;
  const num=input.valueAsNumber;
  state.canonical=state.unit==='Yard #'?(num-1)*.9144:convert(num,state.unit,state.base,state.group);
 }
 const {canonical:n,unit,group,lo,hi,step}=state;
 let error='';
 if(n<lo||n>hi)error='Enter a value between '+input.min+' and '+input.max+' '+unit+'.';
 if(group==='Share'&&step!=='any'&&Math.abs(n/step-Math.round(n/step))>1e-6)error='Use increments of '+convert(step,'%',unit,group)+' '+unit+'.';
 if(group==='Quantity'&&Math.abs(n-Math.round(n))>1e-8)error='The quantity must equal a whole number of pieces.';
 if(unit==='Yard #'&&!Number.isInteger(input.valueAsNumber))error='Use a whole running yard number.';
 if(group==='Fault position'&&unit==='Yard #'&&input.valueAsNumber>100000)error='Use a yard number up to 100,000.';
 if(!Number.isFinite(n))error='Enter a number.';
 input.setCustomValidity(error);
 return group==='Quantity'&&Math.abs(n-Math.round(n))<=1e-8?Math.round(n):n;
}
function bind(input,key,position=false){
 const suffix=input.nextElementSibling,base=position?'m':suffix.textContent;
 const group=position?'Fault position':dimensions.get(base);
 if(!group)return;
 const box=input.parentElement,label=box.parentElement;
 const caption=label.firstChild.textContent;
 const wrapper=document.createElement('div');
 wrapper.className='measure-field';
 label.replaceWith(wrapper);
 wrapper.append(label,box);
 if(!input.id)input.id='measure-'+input.name;
 label.htmlFor=input.id;
 const menu=makeMenu(group,caption+' unit');
 suffix.replaceWith(menu);
 const state={group,base,lo:+input.min,hi:+input.max,step:input.step,canonical:input.valueAsNumber};
 bindings.set(input,state);
 function show(unit){
  const n=state.canonical;
  const yard=unit==='Yard #';
  const display=x=>yard?Math.floor(normal(x/.9144))+1:convert(x,base,unit,group);
  state.unit=menu.value=unit;
  input.step=yard||unit==='pcs'?'1':'any';
  input.inputMode=input.step==='1'?'numeric':'decimal';
  input.min=String(Math.min(display(state.lo),+formatEntry(display(state.lo))));
  input.max=String(yard?100000:Math.max(display(state.hi),+formatEntry(display(state.hi))));
  input.value=formatEntry(display(n));
  state.shown=input.value;
  input.setAttribute('aria-label',caption+' ('+unit+')');
  input.title=caption+' in '+unit;
  read(input);
 }
 state.apply=()=>show(selections.get(key)||preferred(group,position?'Yard #':base));
 state.apply();
 menu.addEventListener('change',()=>{
   read(input);
   selections.set(key,menu.value);
   show(menu.value);
   indicate();
 });
}
function bindCalculator(){
 for(const input of el('params').querySelectorAll('input'))bind(input,tools[selected].slug+':'+input.name);
}
function bindFaults(){
 const list=el('log').querySelectorAll('.fault');
 list.forEach((node,i)=>{
   const fields=node.querySelectorAll('input');
   bind(fields[0],'pos:'+rows[i].id,true);
   bind(fields[1],'size:'+rows[i].id);
 });
}

function desc(base){
 if(base==='pcs/shift'||base==='pcs/h')return 'Quantity';
 return dimensions.get(base);
}
function renderMenus(scope,measures,refresh){
 const panel=el(scope==='order'?'plan-units':'tool-units');
 const types=new Map();
 for(const d of Object.values(measures||{}))if(d)types.set(desc(d[1]),d[1]);
 const signature=scope+':'+[...types.keys()].join('|');
 if(panel.dataset.signature===signature)return;
 panel.dataset.signature=signature;
 panel.replaceChildren();
 if(!types.size)return;
 const title=document.createElement('strong');title.textContent='Results in';panel.append(title);
 for(const [group,base] of types){
   const id=scope+':result:'+group;
   const menu=makeMenu(group,'Result '+group.toLowerCase()+' unit');
   const mixed=[...Object.values(measures)].filter(d=>d&&desc(d[1])===group).some(d=>d[1]!==base);
   const auto=preferred(group,base.split('/shift')[0].replace('pcs/h','pcs'));
   menu.prepend(new Option(mixed?'Auto':'Auto · '+auto,''));
   menu.value=selections.get(id)||'';
   menu.onchange=()=>{
    if(menu.value)selections.set(id,menu.value);else selections.delete(id);
    indicate();refresh();
   };
   const label=document.createElement('label');
   label.append(group,menu);panel.append(label);
 }
}
function displayQuantity(scope,d){
 if(!d)return;
 const [value,base]=d,group=desc(base);
 const suffix=base==='pcs/shift'?'/shift':base==='pcs/h'?'/h':'';
 const source=suffix?'pcs':base;
 const unit=selections.get(scope+':result:'+group)||preferred(group,source);
 if(unit===source)return;
 const format=v=>{
   const n=convert(v,source,unit,group);
   return n&&Math.abs(n)<.000001?n.toExponential(4):n.toLocaleString('en-US',{maximumFractionDigits:6});
 };
 const amount=Array.isArray(value)?value.map(format).join(' – '):format(value);
 return {amount,unit:unit+suffix};
}
function present(t,r){
 const dims=r.dimensions||[];
 renderMenus(t.slug,dims,update);
 const first=displayQuantity(t.slug,dims[0]);
 if(t.slug==='roll-length'&&first?.unit==='yd'){
   r.metrics[2]=['Usable in metres',r.amount+' m'];
 }
 if(first){
  Object.assign(r,first);
  if(t.slug==='fob')r.title='FOB quote';
  if(t.slug==='cm')r.title='CM cost';
 }
 r.metrics=r.metrics.map(([k,v],i)=>{
  const x=displayQuantity(t.slug,dims[i+1]);if(!x)return [k,v];
  const label=({'Accepted GSM':'Accepted range','Earned minutes':'Earned time','Labour minutes':'Labour time','Gross profit / pc':'Unit profit','Gross BDT':'Gross proceeds'})[k]||k;
  return [label,x.amount+' '+x.unit];
 });
}
function setupDesk(){
 for(const node of form.querySelectorAll('input[type=number]'))bind(node,'order:'+node.id);
 document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{
    preset=b.dataset.preset;selections.clear();
    for(const input of document.querySelectorAll('#tools .unitbox input')){
     const state=bindings.get(input);
     if(state){read(input);state.apply()}
    }
    for(const id of ['tool-units','plan-units'])el(id).dataset.signature='';
    indicate();if(ready)update();if(plannerReady)recalc();
 });
 indicate();
}

let selected=0,report=[];
let nextFault=0;
const fault=(yard,kind,size)=>({id:++nextFault,position:normal((yard-1)*.9144),kind,size});
const examples=()=>[fault(3,'linear',4),fault(7,'hole',.5),fault(18,'linear',10)];
let rows=examples();
const saved=tools.map(tool=>Object.fromEntries(tool.fields.map(f=>[f.key,String(f.value)])));
const buttons=tools.map((tool,i)=>{
 const b=document.createElement('button');
 b.type='button';b.setAttribute('aria-controls','workspace');
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+tool.path+'"/></svg><span>'+tool.name+'<small>'+tool.short+'</small></span>';
 b.onclick=()=>select(i);el('chooser').append(b);return b;
});
if(el('departments')){
 const list=['Quick picks',...groups];
 const tabs=list.map((name,k)=>{
   const b=document.createElement('button');b.type='button';b.textContent=name;
   b.setAttribute('aria-pressed',String(k===0));el('departments').append(b);
   b.onclick=()=>{
     el('ob-match').hidden=name!=='Production';el('findTool').value='';el('search-status').textContent='';el('chooser').scrollTop=0;
     tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
     buttons.forEach((button,i)=>button.hidden=k===0?i>=6:tools[i].group!==name);
     select(buttons.findIndex(button=>!button.hidden));
   };
   return b;
 });
 buttons.forEach((b,i)=>b.hidden=i>=6);
}
function field(f,value){
 return '<label>'+f.label+'<span class="unitbox"><input type="number" inputmode="'+(f.step===1?'numeric':'decimal')+'" required min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" name="'+f.key+'" value="'+value+'" aria-label="'+f.label+' ('+f.unit+')"><span>'+f.unit+'</span></span></label>';
}
const number=(key,label,unit,value,min=0.01,max=100000,step='any')=>({key,label,unit,value,min,max,step});
function faultLog(){
 el('log').innerHTML='<div class="log-heading"><strong>Fault log</strong><button type="button" id="clearFaults">Clear log</button></div>'+
 rows.map((row,i)=>'<div class="fault">'+field(number('yard'+i,'Position','m',0,0,91440),row.position)+
 '<label>Type<select name="kind'+i+'"><option value="linear">Linear</option><option value="hole" '+(row.kind==='hole'?'selected':'')+'>Hole</option></select></label>'+
 field(number('size'+i,'Size','in',1,0.01,1000),row.size)+'<span class="penalty"></span><button type="button" data-remove="'+i+'" aria-label="Remove fault '+(i+1)+'">×</button></div>').join('')+
 '<button type="button" id="addFault">+ Add fault</button>';
 bindFaults();
 el('addFault').onclick=()=>{rows.push(fault(1,'linear',1));faultLog();update();el('measure').elements['yard'+(rows.length-1)].focus()};
 el('clearFaults').onclick=()=>{rows=[];faultLog();update()};
 el('log').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{rows.splice(Number(b.dataset.remove),1);faultLog();update()});
}
function select(index){
 el("workspace").hidden=false;
 if(selected!==index){el('tool-units').replaceChildren();el('tool-units').dataset.signature=''}
 selected=index;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 const t=tools[index];

 el('refs').replaceChildren();
 for(const id of t.ref.split(' ')){
  const link=document.createElement('a');link.textContent=refs[id][0];link.href=refs[id][1];link.target='_blank';link.rel='noopener noreferrer';el('refs').append(link);
 }
 if(el('workspace').animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  el('workspace').animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
 }
 el('tool-title').textContent=t.title;el('hint').textContent=t.hint+({
  woven:' Booking rounds up to a whole yard before conversion.',
  booking:' Booking rounds up to a whole kilogram before conversion.'
 }[t.slug]||'');el('method').textContent=t.method;
 el('params').innerHTML=t.fields.map(f=>field(f,saved[index][f.key])).join('');
 bindCalculator();
 el('log').replaceChildren();if(index===1)faultLog();
 document.querySelector('.lab-end details').open=false;
 update();
}
let seq=0,job;
function update(){
 const ticket=++seq;clearTimeout(job);
 report=[];clearToolExport();
 el('readout').removeAttribute('aria-busy');
 const t=tools[selected],data={},fields=el('measure').elements,box=el('readout'),csv=[['Textile toolkit',t.name]];
 for(const f of t.fields){
   const v=fields.namedItem(f.key);data[f.key]=read(v);saved[selected][f.key]=Number.isFinite(data[f.key])?String(data[f.key]):'';
   csv.push([f.label+' ('+unitOf(v)+')',v.valueAsNumber]);
 }
 if(selected===1){
   const badges=el('log').querySelectorAll('.penalty');
   rows.forEach((r,i)=>{
    const pos=fields['yard'+i],size=fields['size'+i];
    r.position=read(pos);r.kind=fields['kind'+i].value;r.size=read(size);
    badges[i].textContent='—';
    csv.push(['Position '+pos.value+' '+unitOf(pos)+' / '+r.kind,size.value+' '+unitOf(size),'']);
   });
 }
 try{
   const bad=el('measure').querySelector('input:invalid');
   if(bad&&bad.validity.customError)throw Error(bad.getAttribute('aria-label')+' · '+bad.validationMessage);
   if(bad)throw Error(bad.getAttribute('aria-label')+' requires '+(bad.step==='1'?'a whole number':bad.step==='0.01'?'a value in increments of 0.01':'a number')+' from '+bad.min+' to '+bad.max+'.');
   const faults=selected===1?rows.map(v=>({offset:normal(v.position/.9144),kind:v.kind,size:Number(v.size)})):[];
   box.setAttribute('aria-busy','true');box.textContent='Calculating…';
   job=setTimeout(async()=>{
    try{
    const r=await request({tool:t.slug,data,faults});
    if(ticket!==seq)return;
    if(selected===1){
      el('log').querySelectorAll('.penalty').forEach((badge,i)=>{
        badge.textContent=r.scores[i]+' pts';csv[1+t.fields.length+i][2]=r.scores[i]+' pts before cap';
      });
    }
   present(t,r);
   box.innerHTML='<div class="overall"><div>'+r.title+'<strong>'+r.amount+' <small>'+r.unit+'</small></strong></div>'+
   (r.status?'<span class="'+(r.ok?'pass':'review')+'">'+r.status+'</span>':'')+'</div><div class="metrics">'+r.metrics.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'</div>';
   report=[...csv,[r.title,r.amount+' '+r.unit],...r.metrics,...(r.status?[['Assessment',r.status]]:[]),['Basis','Calculated from the inputs above. Check buyer requirements and actual costs before use.'],['Method',t.method],...t.ref.split(' ').map(k=>refs[k])];
   el('exportData').disabled=false;
   }catch(e){if(ticket===seq){box.textContent=e.message;retryButton(box,update)}}
   finally{if(ticket===seq)box.removeAttribute('aria-busy')}
   },160);
 }catch(e){
   report=[];clearToolExport();box.textContent=e.message;
 }
}
el('toolReset').onclick=()=>{
 saved[selected]=Object.fromEntries(tools[selected].fields.map(f=>[f.key,String(f.value)]));
 if(selected===1)rows=examples();select(selected);
};
// A numeric edit fires input immediately, then change on blur. Re-running at blur
// would disable the export button between pointerdown and click.
function watchInputs(form,refresh){
 const edits=new WeakMap();
 form.addEventListener('input',event=>{
   const v=event.target;
   if(v.type==='number')edits.set(v,v.value);
   refresh();
 });
 form.addEventListener('change',event=>{
   const v=event.target;
   if(v.type==='number'&&edits.has(v)){
     const same=edits.get(v)===v.value;
     edits.delete(v);
     if(same)return;
   }
   refresh();
 });
 form.addEventListener('reset',()=>form.querySelectorAll('input').forEach(v=>edits.delete(v)));
}
function prepareExport(id,source){
 const button=el(id);
 button.addEventListener('click',()=>{
   const [slug,rows]=source();
   if(button.disabled||!rows.length)return;
   const name=slug==='order'?'Knitwear-order-summary.csv':slug+'-report.csv';
   const csvText=encodeReport(rows);
   window.saveTextileReport({name,csv:csvText});
 });
 return ()=>{button.disabled=true};
}
const clearToolExport=prepareExport('exportData',()=>[tools[selected].slug,report]);
watchInputs(el('measure'),update);
el('measure').onsubmit=e=>e.preventDefault();
const search=el('findTool');
search.oninput=()=>{
 const words=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 el('chooser').scrollTop=0;
 if(!words.length){el('departments').firstElementChild.click();return}
 el('departments').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
 buttons.forEach((b,i)=>{
   const t=tools[i],haystack=[t.name,t.short,t.title,t.group,t.slug,t.hint,...t.fields.flatMap(f=>[f.label,f.unit,...Object.keys(dim[dimensions.get(f.unit)]||{})])].join(' ').toLowerCase();
   b.hidden=!words.every(word=>haystack.includes(word));
 });
 const index=buttons.findIndex(b=>!b.hidden);
  const showsBulletin=words.every(w=>'operation bulletin ob sewing production capacity smv sam target line balance balancing pitch time study operator manpower machine breakdown efficiency hourly shift'.includes(w));
 el('ob-match').hidden=!showsBulletin;
 el('search-status').textContent=index===-1&&!showsBulletin?'No matches. Try another term or select a category.':'';
 if(index!==-1)select(index);else el('workspace').hidden=true;
};
const by=id=>document.getElementById(id),form=by('order');
const cells=[...document.querySelectorAll('[data-val]')];
let csv=[];
 function invalid(message,node){
   by('error').textContent=message;by('decision').textContent=message;
   by('decision').className='hold';by('export').disabled=true;
   for(const cell of cells)cell.textContent='—';
   csv=[];return node||form;
 }
 let count=0,calcTimer;
 function recalc(jump=false){
   const version=++count;
   clearTimeout(calcTimer);
   csv=[];clearPlanExport();
   by('summary').removeAttribute('aria-busy');
   const sized=form.elements.namedItem('mode').value==='sizes';
   by('simple').hidden=by('simple').disabled=sized;
   by('sizes').hidden=by('sizes').disabled=!sized;
   const entries=[...form.querySelectorAll('input[type=number]')].filter(v=>v.willValidate);
   const data=Object.fromEntries(entries.map(v=>[v.id,read(v)]));
   const bad=entries.find(el=>!el.validity.valid);
   if(bad&&bad.validity.customError)return invalid(bad.labels[0].textContent+' · '+bad.validationMessage,bad);
   if(bad)return invalid(bad.labels[0].firstChild.textContent+' must be '+(bad.step==='1'?'a whole number':'a number')+' between '+bad.min+' and '+bad.max+' in steps of '+bad.step+'.',bad);

   const approval=by('approval').checked,fabricReady=by('fabricReady').checked;
   by('error').textContent='';by('decision').textContent='Calculating…';
   by('summary').setAttribute('aria-busy','true');
   for(const cell of cells)cell.textContent='—';
   calcTimer=setTimeout(async()=>{
    try{
     const {vals,status,hold,dimensions:measures}=await request({tool:'order',sized,data,approval,fabricReady});
     if(version!==count)return;
   by('error').textContent='';by('export').disabled=false;
   by('decision').textContent=status;by('decision').className=hold?'hold':'';
   csv=[['Order input','Value','Unit'],['Entry mode',sized?'Size mix':'Order total'],...entries.map(el=>[el.labels[0].firstChild.textContent,el.valueAsNumber,unitOf(el)]),['Sample approved',by('approval').checked?'Yes':'No'],['Fabric cleared',by('fabricReady').checked?'Yes':'No'],[],['Order summary','Estimate']];
   renderMenus('order',measures,recalc);
   for(const cell of cells){
     const key=cell.dataset.val,display=displayQuantity('order',measures[key]);
     cell.textContent=display?display.amount+' '+display.unit:vals[key];
     csv.push([cell.previousElementSibling?.textContent||cell.parentElement.firstChild.textContent,cell.textContent]);
   }
   csv.push(['Status',status]);
   }catch(e){if(version===count){invalid(e.message);retryButton(by('error'),()=>recalc())}}
   finally{if(version===count)by('summary').removeAttribute('aria-busy')}
   },jump===true?0:180);
   return null;
 }
 function reveal(node){
   const group=node.closest('details');if(group)group.open=true;
   node.focus({preventScroll:true});node.scrollIntoView({block:'start'});
 }
 watchInputs(form,recalc);
 form.onreset=()=>setTimeout(()=>{
   for(const v of form.querySelectorAll('input[type=number]')){
     const state=bindings.get(v);
     if(state){state.canonical=Number(v.defaultValue);state.apply()}
   }
   recalc();
 },0);
 form.onsubmit=e=>{e.preventDefault();reveal(recalc(true)||by('summary'))};
const clearPlanExport=prepareExport('export',()=>['order',csv]);
const exampleCsv="\"Operation Bulletin\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Style\",\"KT-01 · Crew neck\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Buyer\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Line\",\"Line 01\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Date / revision\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Order (pcs)\",\"5000\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Planned efficiency (%)\",\"80\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Shift (min)\",\"540\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Breaks (min)\",\"60\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Allowance basis\",\"basic time\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Good output (pcs)\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"BDT / person / shift\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"No.\",\"Operation\",\"Station\",\"Type\",\"Source\",\"Observed s\",\"Cycles\",\"Repeats / pc\",\"Rating %\",\"Allowance %\",\"Avg cycle s\",\"Basic min / pc\",\"SMV\",\"Assigned\",\"Exact need\",\"Required\",\"Gap\",\"pcs / h\",\"pcs / shift\",\"Load %\",\"Limiting\",\"pcs / h per worker at 100%\",\"pcs / h per worker at planned efficiency\",\"Section / bundle\",\"Stitch type / SPI\",\"Attachment / guide\",\"Grade / QC note\"\r\n\"1\",\"Match front & back\",\"Manual\",\"manual\",\"study\",\"60\",\"5\",\"1\",\"100\",\"15\",\"12\",\"0.2\",\"0.23\",\"1\",\"0.479166666667\",\"1\",\"0\",\"208.695652174\",\"1669\",\"47.9166666667\",\"\",\"260.869565217\",\"208.695652174\",\"\",\"\",\"\",\"\"\r\n\"2\",\"Join shoulders\",\"4T overlock\",\"machine\",\"study\",\"105\",\"5\",\"1\",\"100\",\"15\",\"21\",\"0.35\",\"0.4025\",\"1\",\"0.838541666667\",\"1\",\"0\",\"119.254658385\",\"954\",\"83.8541666667\",\"\",\"149.068322981\",\"119.254658385\",\"\",\"\",\"\",\"\"\r\n\"3\",\"Close neck rib\",\"Lockstitch\",\"machine\",\"study\",\"70\",\"5\",\"1\",\"100\",\"15\",\"14\",\"0.233333333333\",\"0.268333333333\",\"1\",\"0.559027777778\",\"1\",\"0\",\"178.881987578\",\"1431\",\"55.9027777778\",\"\",\"223.602484472\",\"178.881987578\",\"\",\"\",\"\",\"\"\r\n\"4\",\"Attach neck rib\",\"4T overlock\",\"machine\",\"study\",\"210\",\"5\",\"1\",\"100\",\"15\",\"42\",\"0.7\",\"0.805\",\"2\",\"1.67708333333\",\"2\",\"0\",\"119.254658385\",\"954\",\"83.8541666667\",\"\",\"74.5341614907\",\"59.6273291925\",\"\",\"\",\"\",\"\"\r\n\"5\",\"Topstitch neckline\",\"Coverstitch\",\"machine\",\"study\",\"135\",\"5\",\"1\",\"100\",\"15\",\"27\",\"0.45\",\"0.5175\",\"1\",\"1.078125\",\"2\",\"1\",\"92.7536231884\",\"742\",\"107.8125\",\"\",\"115.942028986\",\"92.7536231884\",\"\",\"\",\"\",\"\"\r\n\"6\",\"Attach main label\",\"Lockstitch\",\"machine\",\"study\",\"95\",\"5\",\"1\",\"100\",\"15\",\"19\",\"0.316666666667\",\"0.364166666667\",\"1\",\"0.758680555556\",\"1\",\"0\",\"131.80778032\",\"1054\",\"75.8680555556\",\"\",\"164.7597254\",\"131.80778032\",\"\",\"\",\"\",\"\"\r\n\"7\",\"Hem sleeves\",\"Coverstitch\",\"machine\",\"study\",\"85\",\"5\",\"2\",\"100\",\"15\",\"17\",\"0.566666666667\",\"0.651666666667\",\"2\",\"1.35763888889\",\"2\",\"0\",\"147.314578005\",\"1178\",\"67.8819444444\",\"\",\"92.0716112532\",\"73.6572890026\",\"\",\"\",\"\",\"\"\r\n\"8\",\"Set sleeves\",\"4T overlock\",\"machine\",\"study\",\"110\",\"5\",\"2\",\"100\",\"15\",\"22\",\"0.733333333333\",\"0.843333333333\",\"2\",\"1.75694444444\",\"2\",\"0\",\"113.833992095\",\"910\",\"87.8472222222\",\"\",\"71.1462450593\",\"56.9169960474\",\"\",\"\",\"\",\"\"\r\n\"9\",\"Close side seams\",\"4T overlock\",\"machine\",\"study\",\"140\",\"5\",\"2\",\"100\",\"15\",\"28\",\"0.933333333333\",\"1.07333333333\",\"2\",\"2.23611111111\",\"3\",\"1\",\"89.4409937888\",\"715\",\"111.805555556\",\"Yes\",\"55.900621118\",\"44.7204968944\",\"\",\"\",\"\",\"\"\r\n\"10\",\"Hem bottom\",\"Coverstitch\",\"machine\",\"study\",\"175\",\"5\",\"1\",\"100\",\"15\",\"35\",\"0.583333333333\",\"0.670833333333\",\"2\",\"1.39756944444\",\"2\",\"0\",\"143.105590062\",\"1144\",\"69.8784722222\",\"\",\"89.4409937888\",\"71.5527950311\",\"\",\"\",\"\",\"\"\r\n\"11\",\"Trim threads & inspect\",\"Manual\",\"manual\",\"study\",\"100\",\"5\",\"1\",\"100\",\"15\",\"20\",\"0.333333333333\",\"0.383333333333\",\"1\",\"0.798611111111\",\"1\",\"0\",\"125.217391304\",\"1001\",\"79.8611111111\",\"\",\"156.52173913\",\"125.217391304\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Summary\",\"Value\",\"Unit\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Net shift\",\"480\",\"min\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Target / shift\",\"800\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Target / hour\",\"100\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Takt time\",\"36\",\"s / pc\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Standard time budget\",\"0.48\",\"min / worker per pc\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Garment SMV\",\"6.21\",\"min / pc\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Line capacity / hour\",\"89.4409937888\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Line capacity / shift\",\"715\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Pooled output / shift\",\"989\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Line balance\",\"72.3214285714\",\"%\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Order duration\",\"7\",\"shifts\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Assigned staff\",\"16\",\"people\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Required staff\",\"18\",\"people\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Pooled minimum\",\"13\",\"people\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Operators\",\"14\",\"assigned\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Helpers\",\"2\",\"assigned\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Machines\",\"16\",\"needed\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Helpers\",\"2\",\"needed\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Target attainment\",\"0\",\"%\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Actual efficiency\",\"0\",\"%\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Labour / shift\",\"\",\"BDT\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Labour / piece at capacity\",\"\",\"BDT\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Earned minutes\",\"0\",\"min\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Labour / dozen at capacity\",\"\",\"BDT\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Target gap\",\"85\",\"pcs\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Machine & helper plan\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Station\",\"Assigned\",\"Needed\",\"Gap\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Manual / helper\",\"2\",\"2\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"4T overlock\",\"7\",\"8\",\"1\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Lockstitch\",\"2\",\"2\",\"0\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Coverstitch\",\"5\",\"6\",\"1\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Hourly targets (pcs)\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"Net min\",\"Target\",\"Target to date\",\"Capacity to date\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"0–60\",\"100\",\"100\",\"89\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"60–120\",\"100\",\"200\",\"178\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"120–180\",\"100\",\"300\",\"268\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"180–240\",\"100\",\"400\",\"357\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"240–300\",\"100\",\"500\",\"447\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"300–360\",\"100\",\"600\",\"536\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"360–420\",\"100\",\"700\",\"626\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n\"420–480\",\"100\",\"800\",\"715\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"\r\n";
// A4 landscape. Give each table its own repeating header on long bulletins.
function bulletinDocument({inputs,opRows,totals,machineRows,hours,verdict,names}){
 const ink='#142e28',gold='#e8c180',teal='#266251',muted='#506960';
 const value=x=>typeof x==='number'?Number(x.toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4}):String(x??'');
 const runs=x=>value(x).split(/([\u0980-\u09ff\u200c\u200d]+)/gu).filter(Boolean)
   .map(part=>({text:part,font:/[\u0980-\u09ff]/u.test(part)?'Bengali':'Noto'}));
 const text=(v,opts={})=>({text:runs(v),...opts});
 const title=(label,newPage=false)=>text(label,{bold:true,fontSize:20,color:ink,margin:[0,0,0,8],...(newPage?{pageBreak:'before'}:{})});
 const section=label=>text(label,{fontSize:12,bold:true,color:teal,margin:[0,11,0,5]});
 const line=(label,opts={})=>text(label,{fontSize:9,color:muted,margin:[0,0,0,7],...opts});
 const unit=(x,precision=2)=>x===''||x==null?'—':Number(x).toLocaleString('en-US',{maximumFractionDigits:precision});
 function table(labels,rows,widths,left=[0],highlight=()=>false,compact=false){
   return {table:{headerRows:1,dontBreakRows:true,keepWithHeaderRows:1,widths,
     body:[labels,...rows].map((row,i)=>row.map((v,j)=>text(v,{
       alignment:left.includes(j)?'left':'right',fontSize:compact?8:8.6,
       bold:!i||highlight(row)&&j===1,color:!i?'#ffffff':ink,
       fillColor:!i?ink:highlight(row)?'#fbebcd':i%2?'#f0f5f2':'#ffffff'
     })))},layout:{hLineWidth:()=>0,vLineWidth:()=>0,paddingLeft:()=>5,paddingRight:()=>5,
       paddingTop:()=>compact?3:4,paddingBottom:()=>compact?3:4}};
 }
 const heading=inputs.slice(0,4).filter(([,v])=>v).map(([k,v])=>k+'  '+v).join('     /     ');
 const metrics=[
   ['Garment SMV',unit(totals[5][1],4)+' min'],['Shift target',unit(totals[1][1])+' pcs'],
   ['Line capacity',unit(totals[7][1])+' pcs'],['Assigned / needed',unit(totals[11][1])+' / '+unit(totals[12][1])]
 ];
 const report=[
   title('Operation Bulletin'),line(heading||'Sewing line plan'),
   {table:{widths:['*','*','*','*'],body:[metrics.map(([label,v])=>({
     stack:[text(label,{fontSize:8.5,color:gold}),text(v,{fontSize:14,bold:true,color:'#ffffff'})],
     fillColor:ink,margin:[8,5,6,5]}))]},layout:'noBorders'},
   section(verdict),line('Limiting operations  /  '+names),
   table(['No.','Operation','Station','SMV','Staff','Need','Gap','pcs / h','pcs / shift','Load %'],
    opRows.map(r=>[r[0],r[1],r[2],unit(r[12],4),r[13],r[15],r[16],unit(r[17]),r[18],unit(r[19],1)]),
    [23,'*',104,52,35,35,35,53,64,50],[0,1,2],row=>opRows[row[0]-1]?.[20]==='Yes'),
   line('Gold rows limit output. A positive gap indicates a shortage. Hourly rates use assigned staff and planned efficiency.',{margin:[0,9,0,0]}),
   title('Time study',true),line(heading||'Sewing line plan'),
   line(inputs.slice(4).map(([k,v])=>k+'  '+value(v)).join('     /     ')),
   table(['No.','Operation','Source','Total s','Cycles','Repeats','Rating %','Allow. %','Avg s','Basic min','SMV'],
    opRows.map(r=>[r[0],r[1],r[4]==='study'?'Study':'Approved',...r.slice(5,13).map(v=>unit(v,4))]),
    [22,'*',55,48,40,43,45,45,48,61,50],[0,1,2]),
   line('Times are per garment except the observed total and average cycle. Approved SMVs already include repeats and allowances.',{margin:[0,8,0,0]})
 ];
 const notes=opRows.filter(r=>r.slice(23).some(Boolean));
 if(notes.length)report.push(section('Operation notes'),table(['No.','Section','Stitch / SPI','Attachment','Grade / QC note'],notes.map(r=>[r[0],...r.slice(23)]),[23,'*','*','*','*'],[0,1,2,3,4]));
 const totalRows=totals.map(([name,x,u])=>[name,unit(x,4),u]);
 report.push(title('Line performance',true),line(heading||'Sewing line plan'),
   {columns:[0,12].map(i=>table(['Measure','Value','Unit'],totalRows.slice(i,i+12),['*',61,97],[0,2],undefined,true)),columnGap:18},
   {columns:[
     {stack:[section('Machine & helper plan'),table(['Station','Assigned','Needed','Gap'],machineRows,['*',60,56,38],[0],undefined,true),
       line('Positive gaps indicate shortages. Check individual operations before reassigning staff. Costs exclude overhead and materials.',{margin:[0,9,0,0]})]},
     {stack:[section('Hourly targets · pcs'),table(['Net minutes','Target','Cumulative','Capacity to date'],hours,['*',50,77,90],[0],undefined,true)]}
   ],columnGap:18});
 return {pageSize:'A4',pageOrientation:'landscape',pageMargins:[32,48,32,36],
   info:{title:'Operation Bulletin',author:'Textile Desk'},defaultStyle:{font:'Noto',color:ink,fontSize:9},
   header:()=>({margin:[32,20,32,0],columns:[text('TEXTILE DESK',{fontSize:9,bold:true,characterSpacing:1.3,color:teal}),
     text('APPAREL MERCHANDISING     /     SEWING LINE',{alignment:'right',fontSize:8,color:muted})]}),
   footer:(i,n)=>({margin:[32,11,32,0],columns:[text('Planning estimate · Verify measurements and staffing before production.',{fontSize:8,color:muted}),
     text('Operation Bulletin     /     '+i+' of '+n,{alignment:'right',fontSize:8,bold:true,color:teal})]}),
   content:report};
}
const bulletinFonts={
 Noto:{normal:'NotoSans-Regular.ttf',bold:'NotoSans-Bold.ttf'},
 Bengali:{normal:'NotoSansBengali-Regular.ttf',bold:'NotoSansBengali-Bold.ttf'}
};
// Loaded only for edited reports. Send edited reports only to a requested same-origin report tab.
let pdfAssets;
function getPdfAssets(){
 if(!pdfAssets){
   const lib=window.pdfMake?Promise.resolve():new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.src='./assets/pdf/pdfmake-0.2.23.min.js';
     script.onload=resolve;script.onerror=reject;document.head.append(script);
   });
   const fonts=Object.values(bulletinFonts).flatMap(f=>Object.values(f)).map(async name=>{
     const response=await fetch('./assets/pdf/'+name);
     if(!response.ok)throw Error('Font unavailable');
     const bytes=new Uint8Array(await response.arrayBuffer());
     let raw='';
     for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
     return [name,btoa(raw)];
   });
   pdfAssets=Promise.all([lib,Promise.all(fonts)]).then(([,files])=>Object.fromEntries(files))
     .catch(err=>{pdfAssets=null;throw err});
 }
 return pdfAssets;
}
function pdfBytes(data){
 return new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>{pdfAssets=null;reject(Error('Timed out'))},30000);
   getPdfAssets().then(files=>{
     window.pdfMake.createPdf(bulletinDocument(data),{},bulletinFonts,files)
       .getBuffer(buf=>{clearTimeout(timeout);resolve(buf)});
   }).catch(e=>{clearTimeout(timeout);reject(e)});
 });
}
function bulletinOutput(root){
 let panel,origin;
 const release=new Set();
 function close(){
   panel?.remove();panel=null;
   for(const url of release)URL.revokeObjectURL(url);
   release.clear();
 }
 function open(trigger,key,record){
   close();
   origin=trigger;
   const pdf=key==='print';
   const csv=encodeReport(record.csv,record.columns);
   const example=csv===exampleCsv;
   const node=document.createElement('div');
   panel=node;node.className='ob-output';node.tabIndex=-1;
   node.setAttribute('role','region');node.setAttribute('aria-label',pdf?'Print or download PDF':'CSV export');
   node.innerHTML=`<div class="ob-file-heading"><strong>Operation Bulletin · ${pdf?'PDF':'CSV'}</strong>
     <button type="button" data-file="close" aria-label="Close report">Close ×</button></div>
     <p role="status"></p><div class="ob-actions">
     <a class="ob-gold" data-file="download" hidden>Download ${pdf?'PDF':'CSV'}</a>
     <a target="_blank" rel="noopener" data-file="open" hidden>Open PDF ↗</a>
     <button type="button" data-file="print" hidden>Print now</button>
     <button type="button" data-file="copy" hidden>Copy CSV</button>
     <button type="button" data-file="share" hidden>Share file</button>
     <button type="button" data-file="retry" hidden>Retry</button></div>
     ${pdf?`<details class="ob-backup"><summary>Open outside this preview</summary>
       <p>${example?'Open the sample in your browser to print or save it.':'If a new tab cannot connect, copy your report first, then paste it on the report page. The link alone contains no order data.'}</p>
       <div class="ob-actions"><button type="button" data-file="transfer" hidden>Copy report</button>
       <a target="_blank" rel="noopener" data-file="browser">Open report page ↗</a>
       <button type="button" data-file="copyLink">Copy link</button></div>
       <input readonly type="text" aria-label="Report page address" data-file="address">
     </details>`:''}
     <div class="ob-preview" tabindex="0" hidden></div>
     <textarea readonly hidden wrap="off" rows="6" aria-label="CSV file contents" spellcheck="false"></textarea>`;
   const get=k=>node.querySelector('[data-file="'+k+'"]');
   const status=s=>node.querySelector('[role=status]').textContent=s;
   const dismiss=()=>{close();origin.focus()};
   get('close').onclick=dismiss;
   node.onkeydown=e=>{if(e.key==='Escape')dismiss()};
   get('retry').onclick=()=>open(trigger,key,record);
   trigger.closest('.ob-actions').after(node);
   node.focus({preventScroll:true});
   const filename=pdf?'operation-bulletin.pdf':'operation-bulletin.csv';
   const path='./reports/'+filename;
   let file=null;
   function wirePdf(){
     const actions=window.reportActions;
     const blocks=actions.blocks(root.querySelector('#ob-paper'));
     const standalone='./operation-bulletin.html'+(example?'':'?custom=1');
     const backup=node.querySelector('.ob-backup');
     const embedded=window.self!==window.top;
     if(embedded)backup.open=true;
     const other=get('browser');
     other.href=standalone;
     const copy=get('transfer');
     copy.hidden=example;
     copy.onclick=async()=>{
       const text=JSON.stringify({type:'textile-bulletin',blocks});
       try{
         await navigator.clipboard.writeText(text);
         status('Report copied. Open the report page in a browser, paste it there and choose Load my report.');
       }catch{
         const area=node.querySelector('textarea');
         area.hidden=false;area.value=text;area.focus();area.select();
         status('Copy the selected report text. Paste it into the report page to print your current figures.');
       }
     };
     get('address').value=new URL(standalone,location.href).href;
     get('address').onclick=e=>e.target.select();
     get('copyLink').onclick=async()=>{
       try{await navigator.clipboard.writeText(get('address').value);status('Report page link copied. Paste it in a browser tab.')}
       catch{get('address').focus();get('address').select();status('Copy the selected link and open it in a browser tab.')}
     };
     function launch(mode){
       const url=new URL(standalone,location.href);
       url.searchParams.set('action',mode);
       const id=Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('');
       if(!example)url.hash=id;
       let tab;
       try{tab=window.open(url.href,'_blank')}catch{}
       if(!tab){
         backup.open=true;
         status('The new tab was blocked. Open the report page below or copy its address into your browser.');
         return false;
       }
       status(mode==='print'?'Use the print dialog in the report tab.':'Check the report tab for your PDF.');
       if(!example){
         const snapshot=file;
         const remove=()=>window.removeEventListener('message',send);
         function send(e){
           if(e.origin!==location.origin||e.source!==tab||e.data?.type!=='bulletin-ready'||e.data.id!==id)return;
           remove();
           tab.postMessage({type:'textile-bulletin',id,blocks,file:snapshot},location.origin);
         }
         window.addEventListener('message',send);
         setTimeout(remove,45000);
       }
       return true;
     }
     if(!example)other.onclick=e=>{if(launch('view'))e.preventDefault()};
     get('print').onclick=()=>{
       if(launch('print')||embedded)return;
       try{window.print()}catch{backup.open=true}
     };
     function saveLink(blob){
       file=blob;
       const link=get('download');
       link.removeAttribute('target');
       if(embedded){
         // An attachment in an embedded preview can be silently dropped.
         // Open a regular page with a real download link and file picker.
         link.removeAttribute('download');
         link.target='_blank';link.rel='noopener';
         link.href=standalone+(example?'?':'&')+'action=download';
         link.onclick=e=>{if(launch('download'))e.preventDefault()};
       }else{
         actions.nativeSave(link,example?actions.sample:()=>file,status);
       }
     }
     return saveLink;
   }
   const handlePdf=pdf?wirePdf():null;
   const attach=blob=>{
     if(panel!==node)return;
     const download=get('download');
     const url=example?path:URL.createObjectURL(blob);
     if(!example)release.add(url);
     if(example){download.target="_blank";download.rel="noopener"}
     download.href=example&&pdf?'./download/'+filename:url;
     download.download=filename;download.hidden=false;
     download.onclick=()=>status(pdf?'Check Downloads. You can also open the PDF in a new tab to print or save it.':'Check Downloads. If the file is blocked, use Copy CSV or select the text below.');
     if(pdf){
       handlePdf(blob);
       get('open').href=url;get('open').hidden=false;
       status(window===window.top?'Your PDF is ready. Choose Download PDF to save it or Print now to print the report.':'Download and print open a separate report tab. If it stays closed, use the link below.');
     }
     if(blob&&navigator.share&&navigator.canShare&&typeof File!=='undefined'){
       try{
         const file=new File([blob],filename,{type:blob.type});
         if(navigator.canShare({files:[file]})){
           get('share').hidden=false;
           get('share').onclick=async()=>{try{await navigator.share({files:[file]})}
             catch(e){if(e.name!=='AbortError')status('Sharing is unavailable. Use the download link instead.')}};
         }
       }catch{}
     }
   };
   const failed=()=>{
     if(panel!==node)return;
     get('retry').hidden=false;
     status(pdf?'PDF generation was unavailable. Use Print now and select Save as PDF, or retry.':'Unable to start the download. Copy the CSV below or retry.');
   };
   if(pdf){
     const preview=node.querySelector('.ob-preview');
     preview.innerHTML=root.querySelector('#ob-paper').innerHTML;preview.hidden=false;
     get('print').hidden=false;
     status('Preparing your PDF…');
     if(example)attach(null);
     else pdfBytes(record.pdf).then(bytes=>{
       if(panel===node)attach(new Blob([bytes],{type:'application/pdf'}));
     }).catch(failed);
   }else{
     const area=node.querySelector('textarea');area.hidden=false;area.value=csv;
     get('copy').hidden=false;
     get('copy').onclick=async()=>{
       try{await navigator.clipboard.writeText(csv);status('CSV copied.')}
       catch{area.focus();area.select();status('Text selected. Press Ctrl+C or ⌘C, or use Copy on your phone.')}
     };
     try{
       attach(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
       get('download').click();
     }catch{failed()}
   }
   node.scrollIntoView({block:'nearest'});
 }
 return {open,close};
}
function initBulletin(){
 const root=el('bulletin'), $=s=>root.querySelector(s);
 const output=bulletinOutput(root);
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const f=(x,n=2)=>x==null?'—':Number(x.toPrecision(12)).toLocaleString('en-US',{maximumFractionDigits:n});
 const fixed=x=>x==null?'':Number(x.toPrecision(12));
 const seq=i=>String(i+1).padStart(2,'0');
 const opt=(value,label)=>'<option value="'+esc(value)+'">'+esc(label)+'</option>';
 const button=(action,label,extra='')=>'<button type="button" data-action="'+action+'" '+extra+'>'+label+'</button>';
 const field=(key,label,value,lo,hi,step=1)=>'<label>'+label+'<input type="number" name="'+key+'" min="'+lo+'" max="'+hi+'" required inputmode="'+(step===1?'numeric':'decimal')+'" step="'+step+'" value="'+value+'"></label>';
 const textField=(key,label,value,required=false)=>'<label>'+label+'<input name="'+key+'" maxlength="90" type="text" '+(required?'required ':'')+'value="'+esc(value)+'"></label>';
 const sample=[
  ['Match front & back','Manual',12,1],['Join shoulders','4T overlock',21,1],
  ['Close neck rib','Lockstitch',14,1],['Attach neck rib','4T overlock',42,2],
  ['Topstitch neckline','Coverstitch',27,1],['Attach main label','Lockstitch',19,1],
  ['Hem sleeves','Coverstitch',17,2,2],['Set sleeves','4T overlock',22,2,2],
  ['Close side seams','4T overlock',28,2,2],['Hem bottom','Coverstitch',35,2],
  ['Trim threads & inspect','Manual',20,1]
 ];
 const machines=['4T overlock','3T overlock','5T safety stitch','Lockstitch','Coverstitch','Flatlock','Bartack','Buttonhole','Button attach','Manual'];
 root.innerHTML=`
 <div class="ob-toolbar"><div><p class="ob-kicker">Sewing line planning</p><h3>Operation Bulletin</h3></div>
 <div class="ob-actions">${button('undoTop','Undo','hidden')}${button('new','New sheet')}${button('example','Load example')}${button('print','Print / PDF','disabled')}${button('csv','Export CSV','class="ob-gold" disabled')}</div></div>
 <p class="ob-note" id="ob-intro"></p>
 <form id="ob-form" novalidate autocomplete="off">
 <div class="ob-setup">
 <div class="ob-fields ob-main">
 ${textField('style','Style / product','KT-01 · Crew neck')}${field('target','Target / shift · pcs',800,1,10000000)}
 ${field('efficiency','Efficiency · %',80,.01,300,'any')}${field('shift','Shift · min',540,1,1440)}${field('breaks','Breaks · min',60,0,1439)}
 </div>
 <details class="ob-options"><summary>Order, cost &amp; allowance settings</summary>
 <div class="ob-fields">
 ${textField('buyer','Buyer','')}${textField('line','Line / factory','Line 01')}${textField('rev','Date / revision','')}
 ${field('order','Order · pcs',5000,1,100000000)}${field('actual','Good pcs / full shift',0,0,10000000)}
 ${field('paid','BDT / person / shift',0,0,10000000,'any')}
 <label>Allowance basis<select name="basis">${opt('basic','% of basic time')}${opt('standard','% of standard time')}</select></label>
 </div><p>Enter 0 for unused cost or output. Apply the same attendance and labour scope across all operations. Exclude breaks already deducted from shift time when setting allowances.</p></details>
 </div>
 <div id="ob-result" aria-live="polite" aria-atomic="true"></div>
 <div class="ob-rowhead"><h4>Operation breakdown <span id="ob-count"></span></h4>${button('add','＋ Add operation')}</div>
 <p class="ob-note">Open a numbered row to edit the time study, machine or approved SMV. Need shows the people required for your target. Hourly and shift outputs use assigned staff.</p>
 <datalist id="ob-machines">${machines.map(m=>opt(m,m)).join('')}</datalist>
 <div class="ob-grid ob-head" aria-hidden="true"><span>Operation / station</span><span>SMV</span><span>Assigned</span><span>Need</span><span>pcs / h</span><span>pcs / shift</span><span>Load</span></div>
 <div id="ob-rows"></div>
 <div class="ob-actions ob-bottom">${button('add','＋ Add operation')}${button('balance','Staff to target','disabled')}${button('undo','Undo','hidden')}${button('top','See results ↑')}</div>
 </form>
 <div id="ob-detail"></div>
 <details class="ob-method"><summary>Formulas, assumptions &amp; reference</summary>
 <p><b>Time study.</b> Average cycle = total observed seconds ÷ observed cycles. Basic minutes per garment = average cycle × repeats per garment × rating ÷ 100 ÷ 60. A 100% rating represents standard pace. Time one repeat per cycle.</p>
 <p><b>Standard minute value (SMV).</b> Multiply basic time by (1 + allowance ÷ 100) for an allowance on basic time. For an allowance on standard time, divide basic time by (1 − allowance ÷ 100). Approved SMV already includes all repeats and allowances. Garment SMV is the sum of the operation SMVs.</p>
 <p><b>Targets.</b> Net minutes = shift − breaks. Available standard minutes per worker = net minutes × planned efficiency ÷ 100. Takt = net seconds ÷ target. Required workers per operation = target × SMV ÷ available standard minutes, rounded up. Staffing to target assigns these whole workers to each row. The pooled minimum rounds staffing up only after summing the fractional requirements across operations. Standard time budget = available standard minutes per worker ÷ target.</p>
 <p><b>Capacity.</b> Each operation processes every garment. Hourly rate = staff × 60 × planned efficiency ÷ 100 ÷ SMV. Shift capacity is the lowest operation rate × net hours, rounded down. Load = required fractional staff ÷ assigned staff × 100. More than 100% means a shortage. Zero staff stops the line.</p>
 <p><b>Line balance.</b> Pooled output = all staff × available standard minutes ÷ garment SMV. Balance = limiting output ÷ pooled output before rounding. One trained person per dedicated machine or manual station. No staff sharing, start-up losses, machine downtime or rework beyond planned efficiency. Assumes steady flow and sufficient work in progress.</p>
 <p><b>Performance.</b> Order duration uses the full order at planned capacity. Good output measures one full shift and does not reduce the order. Actual efficiency = good pieces × garment SMV ÷ (staff × net minutes) × 100. Labour cost per piece = staff × pay per shift ÷ whole pieces at planned capacity. It excludes overhead and materials. Estimates depend on measured times and factory rules.</p>
 <a href="${esc(refs.ie[1])}" target="_blank" rel="noopener">Training reference · ${esc(refs.ie[0])} ↗</a></details>
 <div id="ob-paper"></div>`;
 const form=$('#ob-form'),rows=$('#ob-rows'),result=$('#ob-result'),detail=$('#ob-detail');
 const action=key=>$('[data-action="'+key+'"]');
 const all=()=>[...rows.children];
 const get=(node,key)=>node.querySelector('[name="'+key+'"]');
 const top=key=>get($('.ob-setup'),key);
 let serial=0,version=0,timer,active,undo;
 function station(name='',machine='Lockstitch',sec=20,staff=1,repeat=1){
   return {name,machine,staff,repeat,section:'',stitch:'',attachment:'',note:'',manual:machine==='Manual'?'manual':'machine',mode:'study',seconds:sec*5,cycles:5,rating:100,allowance:15,smv:0.5};
 }
 function makeRow(value,open=false){
   const box=document.createElement('div');box.className='ob-row';
   const id='ob-edit-'+(++serial);
   box.innerHTML=`<div class="ob-grid">
   <button class="ob-name" type="button" data-action="edit" aria-expanded="${open}" aria-controls="${id}"><span class="ob-index"></span><span><strong></strong><small></small></span></button>
   <div data-label="SMV" data-show="smv"></div>
   <label class="ob-staff"><span>Assigned</span><input type="number" min="0" max="10000" required name="staff" inputmode="numeric" step="1"></label>
   <div data-label="Need" data-show="need"></div><div data-label="pcs / h" data-show="hour"></div><div data-label="pcs / shift" data-show="shift"></div>
   <div data-label="Load" class="ob-load"><span data-show="load"></span><i></i></div></div>
   <div class="ob-edit" id="${id}" ${open?'':'hidden'}>
   <div class="ob-fields">
   ${textField('name','Operation','',true)}
   <label>Station<select name="manual">${opt('machine','Machine')}${opt('manual','Manual / helper')}</select></label>
   <label>Machine / task<input type="text" maxlength="60" name="machine" list="ob-machines" required></label>
   <label>Time source<select name="mode">${opt('study','Time study')}${opt('smv','Approved SMV')}</select></label>
   </div>
   <fieldset class="ob-fields ob-study">
   ${field('seconds','Observed total · s',100,.001,864000,'any')}${field('cycles','Cycles observed',5,1,10000)}${field('repeat','Repeats / pc',1,1,1000)}
   ${field('rating','Rating · %',100,.01,500,'any')}${field('allowance','Allowance · %',15,0,100,'any')}
   </fieldset><fieldset class="ob-direct">${field('smv','Approved min / garment',.5,.0001,1440,'any')}</fieldset>
   <p class="ob-basic"></p>
   <details class="ob-options"><summary>Section, stitch &amp; work aids</summary>
   <div class="ob-fields">${textField('section','Section / bundle','')}${textField('stitch','Stitch type / SPI','')}
   ${textField('attachment','Attachment / guide','')}${textField('note','Grade / QC note','')}</div></details>
   <div class="ob-actions">${button('up','↑ Move up')}${button('down','↓ Move down')}${button('duplicate','Duplicate')}${button('remove','Remove')}${button('edit','Done')}</div></div>`;
   for(const [k,v] of Object.entries(value))get(box,k).value=v;
   return box;
 }
 function toggle(box,open){
   box.querySelector('.ob-name').setAttribute('aria-expanded',String(open));
   box.querySelector('.ob-edit').hidden=!open;
 }
 const raw=node=>Object.fromEntries([...node.querySelectorAll('input,select')].map(v=>[v.name,v.value]));
 function snapshot(){return {setup:raw($('.ob-setup')),values:all().map(raw),expanded:all().map(b=>!b.querySelector('.ob-edit').hidden),intro:$('#ob-intro').textContent}}
 function restore(state){
   for(const [k,v] of Object.entries(state.setup))top(k).value=v;
   rows.replaceChildren(...state.values.map((v,i)=>makeRow(v,state.expanded[i])));
   $('#ob-intro').textContent=state.intro;
 }
 function loadExample(example){
   form.reset();
   if(!example){top('style').value='';top('line').value=''}
   $('.ob-setup details').open=false;
   rows.replaceChildren(...(example?sample.map(v=>makeRow(station(...v))):[makeRow(station(),true)]));
   $('#ob-intro').textContent=(example?'Separate sewing example with 11 operations. The Order Planner uses a different SMV and staffing plan. ':'Enter your measured times or approved SMVs. ')+'Export before leaving this page. Edits are kept only in this tab until reload.';
 }
 function show(box,k,value){box.querySelector('[data-show="'+k+'"]').textContent=value}
 function refresh(){
   const rev=++version;clearTimeout(timer);active=null;output.close();
   for(const k of ['csv','print','balance'])action(k).disabled=true;
   if(result.querySelector('.ob-kpis'))result.style.minHeight=result.offsetHeight+'px';
   detail.replaceChildren();$('#ob-paper').replaceChildren();
   action('undo').hidden=!undo;action('undoTop').hidden=!undo;
   const boxes=all();
   $('#ob-count').textContent=boxes.length;
   root.querySelectorAll('[data-action="add"]').forEach(b=>b.disabled=boxes.length>=150);
   const setup=raw($('.ob-setup'));
   const ops=boxes.map((box,i)=>{
     const row=raw(box),study=row.mode==='study';
     const q=s=>box.querySelector(s);
     q('.ob-index').textContent=seq(i);
     q('.ob-name strong').textContent=row.name.trim()||'Name this operation';
     q('.ob-name small').textContent=row.machine+' · '+(study?'Time study':'Approved SMV');
     q('.ob-staff input').setAttribute('aria-label','Assigned staff · '+seq(i)+' '+row.name);
     q('.ob-study').hidden=q('.ob-study').disabled=!study;
     q('.ob-direct').hidden=q('.ob-direct').disabled=study;
     get(box,'allowance').max=setup.basis==='basic'?100:99.99;
     q('[data-action="up"]').disabled=i===0;
     q('[data-action="down"]').disabled=i===boxes.length-1;
     q('[data-action="remove"]').disabled=boxes.length===1;
     q('[data-action="duplicate"]').disabled=boxes.length>=150;
     box.classList.remove('ob-limited','ob-over');
     box.style.removeProperty('--load');q('.ob-basic').textContent='';
     box.querySelectorAll('[data-show]').forEach(v=>v.textContent='—');
     return {mode:row.mode,manual:row.manual==='manual',staff:+row.staff,...(study?
       {seconds:+row.seconds,cycles:+row.cycles,repeat:+row.repeat,allowance:+row.allowance,rating:+row.rating}:{smv:+row.smv})};
   });
   const data={ops,basis:setup.basis};
   for(const k of ['shift','breaks','target','order','efficiency','actual','paid'])data[k]=+setup[k];
   const bad=[...form.querySelectorAll('input')].find(v=>v.willValidate&&(!v.validity.valid||(v.required&&!v.value.trim())));
   if(bad){
     const box=bad.closest('.ob-row');
     if(box)toggle(box,true);else if(bad.closest('details'))bad.closest('details').open=true;
     const source=box?'Operation '+seq(boxes.indexOf(box))+' · ':'';
     result.textContent=source+bad.labels[0].textContent.trim()+' · '+(bad.type==='text'?'Enter a name.':'Enter '+(bad.step==='1'?'a whole number':'a number')+' from '+bad.min+' to '+bad.max+'.');
     return;
   }
   result.textContent='Calculating line balance…';
   timer=setTimeout(async()=>{
     try{
       const r=await request({tool:'bulletin',data});
       if(rev!==version)return;
       const record={r,setup,data,values:boxes.map(raw)};
       display(record,boxes);active=record;
       for(const k of ['csv','print','balance'])action(k).disabled=false;
       action('balance').disabled=r.lines.some(x=>x.required>10000)||r.lines.every(x=>x.gap===0);
     }catch(e){
       if(rev!==version)return;
       result.textContent=e.message;retryButton(result,refresh);
     }
   },160);
 }
 const stat=(label,value,unit='')=>'<div><span>'+label+'</span><strong>'+value+'</strong> <small>'+unit+'</small></div>';
 function table(head,body){
   const cells=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
   return '<div class="ob-table" tabindex="0"><table><thead>'+cells(head,'th')+'</thead><tbody>'+body.map(v=>cells(v,'td')).join('')+'</tbody></table></div>';
 }
 function display(record,boxes){
   const {r,setup:s,data:d,values}=record;
   const names=r.bottlenecks.map(i=>seq(i)+' '+values[i].name).join(', ');
   const delta=r.capacity-d.target,missing=delta<0;
   const verdict=missing?f(-delta)+' pcs short of target':delta===0?'Target matched':f(delta)+' pcs above target';
   const staffText=r.short?f(r.short)+' additional station assignments needed. Check for reassignment before adding staff.':'Every operation covers its target.';
   result.style.minHeight='';
   result.innerHTML=`<div class="ob-kpis">
     ${stat('Garment SMV',f(r.smv,4),'min / pc')}${stat('Target / hour',f(r.targetHour),'pcs')}
     ${stat('Line capacity',f(r.capacity),'pcs / shift')}${stat('Staff assigned',f(r.staff),'/ '+f(r.required)+' needed')}
   </div><div class="ob-verdict ${missing?'ob-warn':''}"><b>${verdict}</b> · ${f(r.capacityHour)} pcs/h at ${f(d.efficiency)}% efficiency.
   <p>Limiting operation${r.bottlenecks.length>1?'s':''} · ${esc(names)}. ${staffText}</p></div>`;
   const equipment=new Map();
   r.lines.forEach((a,i)=>{
     const box=boxes[i],item=values[i],key=a.manual?'Manual / helper':item.machine.trim();
     const id=a.manual?'manual':'m:'+key.toLowerCase();
     if(!equipment.has(id))equipment.set(id,[key,0,0]);
     const group=equipment.get(id);group[1]+=a.staff;group[2]+=a.required;
     box.classList.toggle('ob-limited',r.bottlenecks.includes(i));
     box.classList.toggle('ob-over',a.gap>0);
     box.style.setProperty('--load',Math.min(100,a.load??100)+'%');
     show(box,'smv',f(a.smv,4));show(box,'need',f(a.required));show(box,'hour',f(a.hourly));show(box,'shift',f(a.shift));
     show(box,'load',a.load==null?'Unstaffed':f(a.load,1)+'%');
     box.querySelector('.ob-basic').textContent=(a.basic==null?'Approved time':f(a.cycle,4)+' s / cycle · '+f(a.basic,4)+' basic min / pc')+
     ' · '+f(a.smv,4)+' standard min / pc · '+f(a.singleFull)+' pcs/h at 100% or '+f(a.singlePlanned)+' pcs/h at planned efficiency per worker · '+f(a.demand,3)+' staff needed before rounding · '+(a.gap>0?'Add '+f(a.gap):a.gap<0?f(-a.gap)+' spare':'Covered');
   });
   const machineHead=['Station','Assigned','Needed','Gap'];
   const machineRows=[...equipment.values()].map(([name,n,need])=>[name,n,need,need-n]);
   const hoursHead=['Net min','Target','Target to date','Capacity to date'];
   const hours=r.schedule.map(h=>[h.start+'–'+h.end,h.goal,h.cumulative,h.possible]);
   const totals=[
     ['Net shift',r.net,'min'],['Target / shift',d.target,'pcs'],['Target / hour',r.targetHour,'pcs'],
     ['Takt time',r.takt,'s / pc'],['Standard time budget',r.pitch,'min / worker per pc'],
     ['Garment SMV',r.smv,'min / pc'],['Line capacity / hour',r.capacityHour,'pcs'],['Line capacity / shift',r.capacity,'pcs'],
     ['Pooled output / shift',r.pooled,'pcs'],['Line balance',r.balance,'%'],['Order duration',r.shifts,'shifts'],
     ['Assigned staff',r.staff,'people'],['Required staff',r.required,'people'],['Pooled minimum',r.pooledStaff,'people'],
     ['Operators',r.machines,'assigned'],['Helpers',r.helpers,'assigned'],['Machines',r.requiredMachines,'needed'],
     ['Helpers',r.requiredHelpers,'needed'],['Target attainment',r.attainment,'%'],['Actual efficiency',r.actualEfficiency,'%'],
     ['Labour / shift',d.paid?r.labour:null,'BDT'],['Labour / piece at capacity',d.paid?r.unitCost:null,'BDT'],['Earned minutes',d.actual*r.smv,'min'],['Labour / dozen at capacity',d.paid&&r.unitCost!==null?r.unitCost*12:null,'BDT'],['Target gap',d.target-r.capacity,'pcs']
   ];
   const detailStats=totals.filter((_,i)=>[0,3,8,9,10,13,14,15,16,17,18,19,20,21,22,23].includes(i));
   detail.innerHTML=`<h4>Line performance</h4><div class="ob-stats">${detailStats.map(([k,v,u])=>stat(k,f(v),u)).join('')}</div>
   <p class="ob-note">Target attainment compares good output with the target. Pooled output assumes freely shared work. Line capacity accounts for the slowest station. A dash means the result is unavailable.</p>
   <div class="ob-pair"><div><h4>Machine &amp; helper plan</h4>${table(machineHead,machineRows)}
   <p class="ob-note">Positive gaps show shortages. Negative gaps show spare positions. Check the operation rows before moving people.</p></div>
   <div><h4>Hourly targets</h4>${table(hoursHead,hours)}
   <p class="ob-note">Working minutes from shift start, excluding breaks. Cumulative quantities round down to whole pieces.</p></div></div>
   <div class="ob-actions ob-bottom">${button('print','Print / PDF')}${button('csv','Export CSV','class="ob-gold"')}</div>`;
   const inputs=[['Style',s.style],['Buyer',s.buyer],['Line',s.line],['Date / revision',s.rev],['Order (pcs)',d.order],['Planned efficiency (%)',d.efficiency],['Shift (min)',d.shift],['Breaks (min)',d.breaks],['Allowance basis',s.basis+' time'],['Good output (pcs)',d.actual],['BDT / person / shift',d.paid]];
   const opHeaders=['No.','Operation','Station','Type','Source','Observed s','Cycles','Repeats / pc','Rating %','Allowance %','Avg cycle s','Basic min / pc','SMV','Assigned','Exact need','Required','Gap','pcs / h','pcs / shift','Load %','Limiting','pcs / h per worker at 100%','pcs / h per worker at planned efficiency','Section / bundle','Stitch type / SPI','Attachment / guide','Grade / QC note'];
   const opRows=r.lines.map((a,i)=>{
     const v=values[i];
     return [i+1,v.name,v.machine,v.manual,v.mode,...(v.mode==='study'?[+v.seconds,+v.cycles,+v.repeat,+v.rating,+v.allowance]:['','','','','']),
       ...[a.cycle,a.basic,a.smv,a.staff,a.demand,a.required,a.gap,a.hourly,a.shift,a.load].map(fixed),r.bottlenecks.includes(i)?'Yes':'',fixed(a.singleFull),fixed(a.singlePlanned),v.section,v.stitch,v.attachment,v.note];
   });
   record.csv=[['Operation Bulletin'],...inputs,[],opHeaders,...opRows,[],['Summary','Value','Unit'],...totals.map(([k,v,u])=>[k,fixed(v),u]),[],['Machine & helper plan'],machineHead,...machineRows,[],['Hourly targets (pcs)'],hoursHead,...hours];
   record.columns=opHeaders.length;
   record.pdf={inputs,opRows,totals,machineRows,hours,verdict,names};
   const printed=[0,1,2,12,13,15,16,17,18,19,20];
   const notes=opRows.filter(row=>row.slice(23).some(Boolean)).map(row=>[row[0],...row.slice(23)]);
   $('#ob-paper').innerHTML='<h2>Operation Bulletin</h2><p>'+inputs.filter(([,v])=>v!=='').map(([k,v])=>esc(k)+' · '+esc(v)).join(' &nbsp; | &nbsp; ')+'</p><h3>'+verdict+'</h3><p>Limiting operation(s) · '+esc(names)+'</p>'+
    table(printed.map(i=>opHeaders[i]),opRows.map(row=>printed.map(i=>typeof row[i]==='number'?f(row[i],i===12?4:2):row[i])))+
    '<h3>Time study</h3>'+table([opHeaders[0],...opHeaders.slice(4,12)],opRows.map(row=>[row[0],...row.slice(4,12).map(x=>typeof x==='number'?f(x,4):x)]))+
    (notes.length?'<h3>Operation notes</h3>'+table(['No.',...opHeaders.slice(23)],notes):'')+
    '<h3>Line performance</h3>'+table(['Measure','Value','Unit'],totals.map(([k,v,u])=>[k,f(v,4),u]))+
    '<h3>Machine &amp; helper plan</h3>'+table(machineHead,machineRows)+'<h3>Hourly targets · pcs</h3>'+table(hoursHead,hours)+
    '<p>Dedicated stations, steady flow and net work time. A positive gap means a shortage. Verify inputs before committing production.</p>';
 }
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('input',e=>{
   undo=null;
   const v=e.target,box=v.closest('.ob-row');
   if(box&&v.name==='manual'){
     const machine=get(box,'machine');
     if(v.value==='manual')machine.value='Manual';
     else if(machine.value==='Manual')machine.value='Lockstitch';
   }
   if(box&&v.name==='machine'&&machines.some(m=>m.toLowerCase()===v.value.trim().toLowerCase()))get(box,'manual').value=v.value.trim().toLowerCase()==='manual'?'manual':'machine';
   refresh();
 });
 root.addEventListener('click',e=>{
   const b=e.target.closest('[data-action]');if(!b||b.disabled)return;
   const key=b.dataset.action,box=b.closest('.ob-row');
   if(key==='edit'){
     const editor=box.querySelector('.ob-edit');
     const invalid=editor.querySelector('input:invalid');
     if(!editor.hidden&&invalid){invalid.reportValidity();return}
     toggle(box,editor.hidden);return;
   }
   if(key==='csv'||key==='print'){
     if(!active)return;
     output.open(b,key,active);
     return;
   }
   if(key==='top'){result.scrollIntoView({block:'center'});return}
   if(key==='undo'||key==='undoTop'){if(undo){restore(undo);undo=null;refresh()}return}
   undo=snapshot();
   let focus;
   switch(key){
    case 'new':case 'example':loadExample(key==='example');break;
    case 'add':focus=makeRow(station(),true);rows.append(focus);break;
    case 'remove':box.remove();break;
    case 'duplicate':focus=makeRow(raw(box),true);box.after(focus);break;
    case 'up':box.previousElementSibling.before(box);break;
    case 'down':box.nextElementSibling.after(box);break;
    case 'balance':
     if(!active)return;
     all().forEach((node,i)=>get(node,'staff').value=active.r.lines[i].required);break;
    default:return;
   }
   refresh();
   if(focus){focus.scrollIntoView({block:'center'});get(focus,'name').focus()}
   else if(key==='balance')result.scrollIntoView({block:'center'});
 });
 loadExample(true);refresh();
}

const guide='https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=';
const sourceLink=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>';
const moneyFmt=(n,min=2,max=min)=>n.toLocaleString('en-US',{minimumFractionDigits:min,maximumFractionDigits:max});
const usdFmt=n=>'$'+moneyFmt(n);
const newNode=(tag,cls,text)=>{const node=document.createElement(tag);node.className=cls;node.textContent=text;return node};
function exportMerch(name,rows,width){
  window.saveTextileReport({name:name+'.csv',csv:encodeReport(rows,width)});
}
function initCosting(){
 const root=el('costing');
 const fields=[['qty','Order · pcs',5000,1,10000000,1],['fx','BDT per USD',120,.01,100000,'any'],['margin','Target margin %',10,0,99.99,.01],['commission','Commission %',0,0,99.99,.01]];
 const defaults=[
  ['Body jersey','kg',200,5,5],['Neck rib','kg',10,5,6],
  ['Sewing thread','pc',1,0,.04],['Labels & tags','pc',1,0,.12],['Packing','pc',1,0,.16],
  ['Cut & make','pc',1,0,.65],['Printing','pc',1,0,.12],['Wash & finish','pc',1,0,.04],
  ['Testing & inspection','lot',1,0,200],['Factory overhead','pc',1,0,.06],
  ['Inland transport','lot',1,0,200],['Bank & export fees','lot',1,0,200]
 ];
 root.innerHTML=`
 <div class="merch-top"><div><small>FOB estimate</small><h3>Garment costing sheet</h3></div>
 <div class="merch-actions"><button id="cost-import">Use planner values</button><button id="cost-reset">Reset example</button></div></div>
 <p class="merch-note" id="cost-note" role="status">KT-01 practice order · Edit the rates or add a cost. The per-piece quote updates in USD.</p>
 <form id="cost-form">
 <div class="merch-fields"><label>Style<input name="styleName" value="KT-01" maxlength="56" required></label>${fields.map(([k,l,v,min,max,step])=>`<label>${l}<input type="number" name="${k}" value="${v}" min="${min}" max="${max}" step="${step}" required inputmode="${step===1?'numeric':'decimal'}"></label>`).join('')}</div>
 <div class="cost-box"><div>
 <div class="cost-header cost-line"><span>Item</span><span>Basis</span><span>Usage</span><span>Extra %</span><span>Rate</span><span>Currency</span><span>Total USD</span></div>
 <div id="cost-items"></div><button type="button" id="cost-add">＋ Add cost line</button>
 <p class="merch-note">For fabric, enter grams per garment and a rate per kg. For pieces or dozens, enter items per garment. For fixed costs, enter lots per order. Use zero extra if your rate includes waste.</p></div>
 <aside class="merch-card" id="cost-card"><small>FOB per piece</small><strong id="cost-price">—</strong>
 <div id="cost-mix" aria-hidden="true"></div><dl id="cost-summary"></dl>
 <p id="cost-status" role="status"></p><div class="merch-actions"><button type="button" id="cost-xls" disabled>Excel sheet</button><button type="button" id="cost-csv" disabled>Export CSV</button></div>
 <p class="merch-note">Excel includes editable formulas. CSV saves the current figures.</p><a href="./save-report.html?sample=template" target="_blank" rel="noopener">KT-01 example · Excel ↗</a><p class="merch-note">Fixed sample · 5,000 pcs at $2.70. Use Excel sheet above for your own figures.</p></aside></div></form>
 <details class="merch-notes"><summary>Costing method &amp; references</summary>
 <p>Each fabric line rounds up to whole kilograms after applying extra to net use. Other quantities allow fractions. BDT rates are divided by the entered exchange rate. Quote = order cost ÷ pieces ÷ (1 − margin share − commission share), rounded up to US cents. Both percentages use the selling price. Estimated profit deducts commission and all entered costs.</p>
 <p>Enter costs through loading at the named port for FOB sea or inland waterway delivery. Exclude international freight and insurance. Check the contract, currency, taxes and which overheads are included in cut &amp; make. These are illustrative rates. Edits last until reload.</p>
 ${sourceLink(guide+'116','SEIP · Garment costing')} ${sourceLink('https://academy.iccwbo.org/incoterms/article/incoterms-2020-fas-or-fob/','ICC Academy · FOB')}</details>`;
 const form=el('cost-form'),list=el('cost-items'),status=el('cost-status'),csv=el('cost-csv'),xls=el('cost-xls');
 const ctrl=k=>form.elements.namedItem(k);
 const basis={kg:'g → kg',pc:'Piece',dz:'Dozen',lot:'Lot'};
 let ticket=0,job,record;
 function line([name,b='pc',u=1,a=0,r=0,c='USD']){
   const node=document.createElement('div');node.className='cost-line';
   const numeric=(label,value,max)=>`<label><span>${label}</span><input type="number" inputmode="decimal" step="any" min="0" max="${max}" required value="${value}"></label>`;
   const select=(label,options)=>`<label><span>${label}</span><select>${Object.entries(options).map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')}</select></label>`;
   node.innerHTML='<label><span>Item</span><input required maxlength="48"></label>'+select('Basis',basis)+numeric('Usage',u,1e6)+numeric('Extra %',a,100)+numeric('Rate',r,1e7)+select('Currency',{USD:'USD',BDT:'BDT'})+'<output>—</output><button type="button" aria-label="Remove cost line">×</button>';
   node.querySelector('input').value=name;
   const [unit,cur]=node.querySelectorAll('select');unit.value=b;cur.value=c;
   node.querySelector('button').onclick=()=>{node.remove();refresh()};
   list.append(node);return node;
 }
 function refresh(){
   const id=++ticket;clearTimeout(job);csv.disabled=xls.disabled=true;record=null;
   const rows=[...list.children];
   el('cost-add').disabled=rows.length>=40;
   el('cost-price').textContent='—';el('cost-summary').replaceChildren();el('cost-mix').replaceChildren();
   rows.forEach(row=>{row.querySelector('output').textContent='—';row.querySelector('button').disabled=rows.length===1});
   const names=[],lines=rows.map(row=>{
     const [name,b,use,extra,rate,currency]=row.querySelectorAll('input,select');
     names.push(name.value.trim());return {basis:b.value,use:use.valueAsNumber,extra:extra.valueAsNumber,rate:rate.valueAsNumber,currency:currency.value};
   });
   const invalid=form.querySelector(':invalid');
   if(invalid||names.includes('')||!ctrl('styleName').value.trim()){
     status.textContent=invalid?invalid.parentElement.textContent.trim()+' · '+invalid.validationMessage:'Enter a style and a name for each line.';return;
   }
   const data={...Object.fromEntries(fields.map(([k])=>[k,ctrl(k).valueAsNumber])),lines};
   status.textContent='Calculating…';
   job=setTimeout(async()=>{
     try{
       const res=await request({tool:'costing',data});
       if(id!==ticket)return;
       const groups=[0,0,0],style=ctrl('styleName').value.trim();
       const report=[['Garment costing',style],...fields.map(([k,l])=>[l,data[k]]),[],['Item','Basis','Usage','Extra %','Rate','Currency','Billed units','Total USD','USD / pc']];
       res.items.forEach((it,i)=>{
        const l=lines[i];rows[i].querySelector('output').textContent=moneyFmt(it.usd);
        const detail=moneyFmt(it.units,0,5)+' '+l.basis+' · $'+moneyFmt(it.per,4)+' / pc';
        rows[i].querySelector('output').title=detail;
        rows[i].querySelector('output').append(newNode('small','',detail));
        groups[l.basis==='kg'?0:l.basis==='lot'?2:1]+=it.usd;
        report.push([names[i],basis[l.basis],l.use,l.extra,l.rate,l.currency,it.units,it.usd,it.per]);
       });
       el('cost-price').textContent=usdFmt(res.price);
       const summary=[['Fabric',groups[0]],['Piece & dozen costs',groups[1]],['Fixed lots',groups[2]],['Total cost',res.total],['Unit cost',res.per],['FOB / dozen',Number((res.price*12).toFixed(2))],['Order value',res.sales],['Commission',res.fee],['Estimated profit',res.profit],['Order value · BDT',res.bdt]];
       for(const sum of groups){const part=document.createElement('i');part.style.width=100*sum/res.total+'%';el('cost-mix').append(part)}
       report.push([],['FOB / pc · USD',res.price]);
       for(const [k,v] of summary){
         el('cost-summary').append(newNode('dt','',k),newNode('dd','',k.includes('BDT')?'৳'+moneyFmt(v):k==='Unit cost'?'$'+moneyFmt(v,4):usdFmt(v)));
         report.push([k,v]);
       }
       status.textContent=moneyFmt(100*res.profit/res.sales)+'% margin after commission';
       record={style,names,data,res,report};csv.disabled=xls.disabled=false;
     }catch(err){if(id===ticket){status.textContent=err.message;retryButton(status,refresh)}}
   },135);
 }
 function load(items,params){
   list.replaceChildren();form.reset();items.forEach(line);
   for(const [key,val] of Object.entries(params))ctrl(key).value=val;
   refresh();
 }
 form.oninput=()=>{if(note.classList.contains("imported")){note.classList.remove("imported");note.textContent="Editing your copy. Changes here do not affect the Order planner."}refresh()};form.onsubmit=e=>e.preventDefault();
 el('cost-add').onclick=()=>{const row=line(['']);refresh();row.querySelector('input').focus()};
 const note=el('cost-note'),hint=note.textContent;
 el('cost-reset').onclick=()=>{load(defaults,{});note.classList.remove('imported');note.textContent=hint};
 el('cost-import').onclick=()=>{
   const get=k=>read(el(k)),mix=by('order').elements.namedItem('mode').value==='sizes';
   let qty=0,grams=0;
   if(mix)for(let i=0;i<5;i++){qty+=get('q'+i);grams+=get('q'+i)*get('g'+i)}
   else{qty=get('qty');grams=qty*get('grams')}
   const inputs=['extra','rate','rib','ribExtra','ribRate','trim','cm','printRate','other','margin','fx',...(mix?Array.from({length:5},(_,i)=>['q'+i,'g'+i]).flat():['qty','grams'])];
   note.classList.remove('imported');
   if(!qty||!Number.isFinite(grams)||inputs.some(k=>!Number.isFinite(get(k))||!el(k).validity.valid)){
     note.textContent='Import skipped. Check quantity, consumption and costs in Order planner. Your sheet is unchanged.';return;
   }
   if(!['rate','trim','cm','printRate','other'].some(k=>get(k)>0)&&!(get('rib')&&get('ribRate'))){
     note.textContent='Import skipped. Enter a cost in Order planner first. Your sheet is unchanged.';return;
   }
   const styleName=ctrl('styleName').value.trim()||'KT-01';
   load([['Body jersey','kg',grams/qty,get('extra'),get('rate')],['Neck rib','kg',get('rib'),get('ribExtra'),get('ribRate')],...['trim','cm','printRate','other'].map((k,i)=>[['Trims & packing','Cut & make','Print & wash','Other FOB costs'][i],'pc',1,0,get(k)])],{styleName,qty,margin:get('margin'),fx:get('fx')});
   note.textContent='Imported '+moneyFmt(qty,0)+' pcs · '+moneyFmt(grams/qty,0,4)+' g per piece'+(mix?' (size-weighted)':'')+' · '+get('margin')+'% margin · '+get('fx')+' BDT/USD. Six cost lines replace the sheet. Commission starts at 0%.';
   note.classList.add('imported');
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)note.animate?.([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:320});
 };
 csv.onclick=()=>exportMerch('Garment-costing',record.report,9);
 xls.onclick=()=>downloadSheet(record);
 load(defaults,{});
}
function initCalendar(){
 const root=el('calendar'),day=86400000;
 const iso=ms=>new Date(ms).toISOString().slice(0,10);
 const time=s=>Date.parse(s+'T00:00:00Z');
 const shift=(s,n)=>iso(time(s)+n*day);
 const label=(s,opt={day:'numeric',month:'short'})=>new Date(time(s)).toLocaleDateString('en-GB',{timeZone:'UTC',...opt});
 const today=()=>{const d=new Date();return iso(d.getTime()-d.getTimezoneOffset()*60000)};
 const start='2026-06-10',end='2026-06-28';
 const steps=[
   ['Lab dip approval','Buyer',25,[],'File the approved shade reference.'],
   ['Fabric in-house','Store',20,[0],'Match rolls and quantities to the booking.'],
   ['Fabric clearance','Quality',19,[1],'Review shade, shrinkage and inspection results.'],
   ['PP sample approval','Buyer',17,[],'Obtain written approval or revised comments.'],
   ['Bulk cutting','Cutting',16,[2,3],'Release the approved marker and size ratio.'],
   ['Sewing complete','Production',6,[4],'Check output against the remaining order.'],
   ['Finishing & packing','Finishing',3,[5],'Check labels, size assortment and cartons.'],
   ['Final inspection','Quality',2,[6],'Collect the inspection report and release.'],
   ['Ex-factory','Logistics',0,[7],'Confirm dispatch and retain handover records.']
 ];
 root.innerHTML=`<div class="merch-top"><div><small>Order follow-up</small><h3>Time &amp; action calendar</h3></div><div class="merch-actions"><button id="ta-new">New schedule</button><button id="ta-reset">Reset example</button><button id="ta-csv">Export CSV</button></div></div>
 <p class="merch-note">Change the ex-factory date to shift all targets. Actual dates stay fixed. Choose a milestone to edit it or record completion.</p>
 <div class="merch-fields ta-setup"><label>Style<input id="ta-style" maxlength="56" required></label><label>Review as of<input type="date" id="ta-now" min="1900-01-01" max="2200-12-31" required></label><label>Ex-factory target<input type="date" id="ta-end" min="1901-01-01" max="2200-12-31" required></label></div>
 <p id="ta-warning" role="alert"></p><p id="ta-progress" role="status"></p><div class="ta-meter" aria-hidden="true"><i></i></div><div class="ta-layout"><div class="merch-card ta-board">
 <div class="ta-month"><button aria-label="Previous month" id="ta-prev">‹</button><strong id="ta-month"></strong><button aria-label="Next month" id="ta-next">›</button></div>
 <div id="ta-grid"></div>
 <div class="ta-key"><span class="done">Done</span><span class="due">Open</span><span class="late">Late</span><span class="blocked">Blocked</span></div>
 <div id="ta-editor"></div></div>
 <div><div class="ta-titles"><strong>Milestones</strong><span>Target / status</span></div><div id="ta-list"></div></div></div>
 <details class="merch-notes"><summary>Scheduling rules &amp; source</summary><p>Example targets count back in calendar days. Confirm weekends, factory closures, lead times and buyer dates separately. The review date determines overdue and completed tasks. Selecting a day with several milestones cycles through those tasks. A missing approval blocks its dependent steps. Late completion remains visible. This is a tracking aid and cannot authorize cutting or shipment.</p><p>Export before reloading. The example uses the KT-01 timeline with a separate fabric clearance check.</p>${sourceLink(guide+'127','SEIP · Time and action planning')}</details>`;
 const asOf=el('ta-now'),delivery=el('ta-end'),style=el('ta-style'),exp=el('ta-csv');
 let tasks,current,month,anchor,report;
 const grid=el('ta-grid'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const move=(node,dx=0,dy=0)=>{
   if(motion.matches||!node.animate)return;
   node.getAnimations?.().forEach(a=>{if(a.id==='ta-move')a.cancel()});
   node.animate([{opacity:.35,transform:'translate('+dx+'px,'+dy+'px)'},{opacity:1,transform:'none'}],
    {id:'ta-move',duration:320,easing:'cubic-bezier(.2,.75,.25,1)'});
 };
 const animateMonth=previous=>{
   if(previous===month)return;
   const shift=previous<month?30:-30;
   move(grid,shift);move(el('ta-month'),shift/2);
 };
 const pick=i=>{
   const previous=month;
   current=i;month=tasks[i].date.slice(0,7)+'-01';editor();draw();
   if(previous)animateMonth(previous);
   move(el('ta-editor'),0,10);
   move(el('ta-list').children[i],-9);
 };
 function load(fresh){
   asOf.value=fresh?today():start;
   delivery.value=anchor=fresh?shift(today(),35):end;style.value=fresh?'New order':'KT-01';
   tasks=steps.map(([name,owner,offset,deps,action],i)=>({name,owner,date:shift(anchor,-offset),deps,action,actual:!fresh&&i<3?shift(anchor,-offset):''}));
   pick(fresh?0:3);
 }
 function editor(){
   const task=tasks[current],editor=el('ta-editor');
   editor.innerHTML=`<small>Selected milestone</small><h4>${task.name}</h4>
   <p>${task.action}</p><label>Owner<input id="ta-owner" maxlength="42" required></label>
   <div><label>Target<input type="date" id="ta-date" min="1900-01-01" max="2200-12-31" required></label>
   <label>Completed<input type="date" id="ta-actual" min="1900-01-01" max="2200-12-31"></label></div>
   <button id="ta-check"></button><p id="ta-gate"></p>`;
   const owner=el('ta-owner'),date=el('ta-date'),actual=el('ta-actual');
   owner.value=task.owner;date.value=task.date;actual.value=task.actual;
   date.disabled=current===tasks.length-1;
   owner.oninput=()=>{task.owner=owner.value;draw()};
   date.onchange=()=>{if(!date.value||!date.validity.valid){date.value=task.date;return}const previous=month;task.date=date.value;month=task.date.slice(0,7)+'-01';draw();animateMonth(previous)};
   actual.onchange=()=>{if(!actual.validity.valid){actual.value=task.actual;return}task.actual=actual.value;draw()};
   el('ta-check').onclick=()=>{task.actual=task.actual?'':asOf.value;actual.value=task.actual;draw()};
 }
 function draw(){
   const bad=[],ref=asOf.value;
   const states=[];
   tasks.forEach((t,i)=>{
     const waits=t.deps.filter(k=>!states[k].closed);
     const closed=!!t.actual&&t.actual<=ref&&!waits.length&&t.deps.every(k=>tasks[k].actual<=t.actual);
     const late=(closed?t.actual:ref)>t.date;
     if(!t.owner.trim())bad.push(t.name+' needs an owner.');
     if(t.deps.some(k=>tasks[k].date>t.date))bad.push(t.name+' is planned before a prerequisite.');
     if(t.actual&&t.deps.some(k=>!tasks[k].actual||tasks[k].actual>t.actual))bad.push(t.name+' has a completion before a required sign-off.');
     const state=closed?'done':late?'late':waits.length?'blocked':'due';
     const text=closed?(late?'Done late':'Done'):late?(waits.length?'Late · blocked':'Overdue'):waits.length?'Blocked':ref===t.date?'Due today':'Open';
     states.push({waits,closed,state,text});
   });
   const selected=states[current],task=tasks[current],check=el('ta-check');
   const waiting=selected.waits.map(k=>tasks[k].name);
   el('ta-gate').textContent=waiting.length?'Waiting for '+waiting.join(' and ')+'.':task.actual?'Recorded '+label(task.actual,{dateStyle:'medium'})+'.':'All prerequisites met.';
   check.textContent=task.actual?'Clear completion':'Complete on review date';
   el('ta-actual').max=ref;
   el('ta-actual').disabled=!!waiting.length&&!task.actual;
   check.disabled=!task.actual&&(!!waiting.length||!asOf.validity.valid);
   if(tasks.some(t=>t.actual>ref))bad.push('Completion dates after the review date do not count yet.');
   if(!style.value.trim()||!asOf.validity.valid||!delivery.validity.valid)bad.push('Check the style and both schedule dates.');
   const done=states.filter(s=>s.closed).length,overdue=states.filter(s=>s.state==='late').length;
   const next=tasks.filter((t,i)=>!states[i].closed&&!states[i].waits.length).sort((a,b)=>a.date.localeCompare(b.date))[0];
   root.querySelector('.ta-meter i').style.transform='scaleX('+done/tasks.length+')';
   el('ta-progress').textContent=done+' / '+tasks.length+' complete · '+overdue+' overdue'+(next?' · Next up — '+next.name+' by '+label(next.date):' · All steps recorded');
   el('ta-warning').textContent=bad.length?'To export, resolve these dates or fields. '+bad.join(' '):'';exp.disabled=!!bad.length;
   const list=el('ta-list');list.replaceChildren();
   report=[['Style',style.value],['As of',ref],['Ex-factory',anchor],[],['Milestone','Owner','Target','Completed','Status','Days late','Prerequisites','Action']];
   tasks.forEach((t,i)=>{
     const s=states[i],b=newNode('button','ta-step','');
     b.setAttribute('aria-pressed',String(i===current));
     const a=newNode('span','',''),z=newNode('span','','');
     a.append(newNode('b','',t.name),newNode('span','',t.owner));
     z.append(newNode('b','',label(t.date,{day:'numeric',month:'short',year:'numeric'})),newNode('span',s.state,s.text));
     b.append(a,z);b.onclick=()=>{pick(i);if(matchMedia('(max-width: 820px)').matches)el('ta-editor').scrollIntoView({block:'start'});else el('ta-owner').focus({preventScroll:true})};list.append(b);
     report.push([t.name,t.owner,t.date,t.actual,s.text,Math.max(0,(time(s.closed?t.actual:ref)-time(t.date))/day),t.deps.map(k=>tasks[k].name).join(', '),t.action]);
   });
   el('ta-month').textContent=label(month,{month:'long',year:'numeric'});
   grid.replaceChildren();
   for(const d of ['Mo','Tu','We','Th','Fr','Sa','Su'])grid.append(newNode('span','',d));
   const first=(new Date(time(month)).getUTCDay()+6)%7;
   for(let i=0;i<first;i++)grid.append(newNode('span','',''));
   for(let j=0;j<31;j++){
     const date=shift(month,j);if(date.slice(0,7)!==month.slice(0,7))break;
     const hits=tasks.flatMap((t,k)=>t.date===date?[k]:[]);
     const node=newNode(hits.length?'button':'span',ref===date?'review':'',j+1);
     if(hits.length){
       node.setAttribute('aria-label',label(date)+' · '+hits.map(k=>tasks[k].name).join(', '));
       node.setAttribute('aria-pressed',String(hits.includes(current)));
       const tags=newNode('i','','');
       for(const k of hits)tags.append(newNode('i',states[k].state,''));
       node.append(tags);node.onclick=()=>{pick(hits[(hits.indexOf(current)+1)%hits.length]);grid.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})};
     }
     grid.append(node);
   }
 }
 function turnMonth(n){
   const d=new Date(time(month));d.setUTCMonth(d.getUTCMonth()+n);
   if(d.getUTCFullYear()>=1900&&d.getUTCFullYear()<=2200){const previous=month;month=iso(d);draw();animateMonth(previous)}
 }
 el('ta-prev').onclick=()=>turnMonth(-1);
 el('ta-next').onclick=()=>turnMonth(1);
 // Horizontal swipes over the month only. Vertical scrolling stays native.
 let gesture,ignoreClick=false;
 grid.addEventListener('pointerdown',e=>{
   ignoreClick=false;
   gesture=e.pointerType==='touch'&&e.isPrimary!==false?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
 },{passive:true});
 grid.addEventListener('pointercancel',()=>{gesture=null});
 grid.addEventListener('pointerup',e=>{
   if(!gesture||gesture.id!==e.pointerId)return;
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
   if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.5)return;
   ignoreClick=true;turnMonth(dx<0?1:-1);
 },{passive:true});
 grid.addEventListener('click',e=>{
   if(ignoreClick&&e.detail){ignoreClick=false;e.preventDefault();e.stopPropagation()}
 },true);
 delivery.onchange=()=>{
   if(!delivery.validity.valid){delivery.value=anchor;draw();return}
   const diff=(time(delivery.value)-time(anchor))/day;
   if(tasks.some(t=>shift(t.date,diff)<'1900-01-01'||shift(t.date,diff)>'2200-12-31')){delivery.value=anchor;el('ta-warning').textContent='Shifted targets must fall between 1900 and 2200.';return}
   tasks.forEach(t=>t.date=shift(t.date,diff));anchor=delivery.value;pick(current);
 };
 asOf.onchange=()=>{if(!asOf.validity.valid)asOf.value=today();draw()};
 style.oninput=draw;
 exp.onclick=()=>exportMerch('Time-and-action',report,8);
 el('ta-new').onclick=()=>load(true);
 el('ta-reset').onclick=()=>load(false);
 load(false);
}
function initGallery(){
 const root=el('gallery');
 const cards=[
 ['jersey','Single jersey','Knit','Small V-shaped stitches form columns on the face. The reverse has curved sinker loops.','Common for T-shirt bodies.','Check the face side, fabric weight, spirality and wash shrinkage against the approved swatch.','encyclopedia-item/single-jersey'],
 ['rib','1 × 1 rib','Knit','Raised and recessed stitch columns alternate across the width.','Common for neckbands and cuffs.','Stretch across the ribs, check recovery and compare the shade to the body fabric.','encyclopedia-item/1-x-1-rib'],
 ['plain','Plain weave','Woven','Each warp end crosses over one pick and under the next. Adjacent ends reverse the order.','Used for shirting and pocketing.','Compare construction, yarn density and finish with the approved sample.','encyclopedia-item/plain-weave'],
 ['twill','3 / 1 twill','Woven','The warp floats over three picks and under one. Staggered interlacings form a diagonal.','A familiar construction in denim.','Confirm the twill direction, intended face and shade before spreading.','encyclopedia-item/twill-2'],
 ['barre','Barré','Knit','Bands run across the fabric in the course direction. The shade or texture changes in stripes.','Variation in yarn properties or feed tension can create banding.','Inspect across the full width under agreed lighting. Compare yarn lots and record the repeat.','defect/0172'],
 ['dropped','Dropped stitch','Knit','Look for a broken column of loops, often forming a ladder with exposed horizontal strands.','A needle or jack may have failed to form a stitch.','Mark the run and inspect adjacent courses. Ask knitting to check the needle and jack.','defect/0189'],
 ['oil','Oil spot','Woven','A dark, irregular patch interrupts the colour while the weave continues underneath.','Oil may have transferred during processing. Other stains can look similar.','Separate the affected length. Check machinery and confirm the stain with quality control before treatment.','defect/0132'],
 ['hole','Hole','Knit','An opening interrupts the fabric. Look for broken yarn ends around its edge.','Damage can occur during knitting, finishing or handling.','Measure the opening and hold the affected panel. Apply the buyer’s specific hole policy.','defect/0184'],
 ['slub','Yarn slub','Woven','A short, thick segment stands out along a yarn. The surrounding yarns keep their normal width.','A thick place in the yarn may be unintentional or part of a designed texture.','Check the approved construction before recording a defect. Note the length and frequency.','defect/0002'],
 ['missing','Missing warp end','Woven','A narrow lengthwise gap appears where one warp yarn is absent. The weft continues across it.','A broken or missing warp end can leave an open streak during weaving.','Trace the line along the roll and record its extent. Ask weaving to check the warp stop motion.','defect/0016']
 ];
 root.innerHTML=`<div class="merch-top"><div><small>Material study</small><h3>Fabric swatches &amp; defects</h3></div>
 <div class="merch-actions" id="fabric-filters" role="group" aria-label="Filter the gallery"></div></div>
 <p class="merch-note">Illustrated close-ups for training. Compare with the approved swatch and the buyer’s inspection rules before grading a roll.</p>
 <div class="fabric-study"><button id="fabric-zoom" aria-pressed="false"><img width="720" height="480" alt=""><span>＋ Zoom 2×</span></button>
 <div id="fabric-info" aria-live="polite"></div></div><div class="fabric-nav"><button id="fabric-prev" aria-label="Previous swatch">←</button><span id="fabric-count"></span><button id="fabric-next" aria-label="Next swatch">→</button></div>
 <div id="fabric-tray"></div>`;
 let visible,index=0;
 const zoom=el('fabric-zoom'),tray=el('fabric-tray'),filters=el('fabric-filters');
 const toggle=on=>{zoom.setAttribute('aria-pressed',String(on));zoom.querySelector('span').textContent=on?'− Zoom out':'＋ Zoom 2×'};
 zoom.onclick=()=>toggle(zoom.getAttribute('aria-pressed')!=='true');
 const path=id=>'./assets/fabric/'+id+'.svg';
 function show(i){
   index=(visible.length+i)%visible.length;
   const [id,title,kind,signal,meaning,check,url]=visible[index],fault=url.startsWith('defect/');
   toggle(false);
   const picture=zoom.querySelector('img');picture.src=path(id);picture.alt=title+' · '+signal;
   el('fabric-info').innerHTML=`<small>${kind} · ${fault?'Defect study':'Construction'}</small><h4>${title}</h4><p>${signal}</p>
    <h5>${fault?'Possible cause':'Typical use'}</h5><p>${meaning}</p><h5>What to check</h5><p>${check}</p>
    ${sourceLink('https://cottonworks.com/'+url+'/','CottonWorks · '+(fault?'Defect reference':'Fabric reference'))}`;
   el('fabric-count').textContent=(index+1)+' / '+visible.length;
   [...tray.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(index===k)));
 }
 for(const [label,filter] of [['All',()=>true],['Swatches',v=>v[6].startsWith('encyclopedia')],['Defects',v=>v[6].startsWith('defect')],['Knit',v=>v[2]==='Knit'],['Woven',v=>v[2]==='Woven']]){
   const btn=newNode('button','',label);filters.append(btn);
   btn.onclick=()=>{
     [...filters.children].forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
     visible=cards.filter(filter);tray.replaceChildren();
     visible.forEach(([id,title],k)=>{
       const b=newNode('button','','');
       b.innerHTML='<img src="'+path(id)+'" alt="" width="144" height="96"><span>'+title+'</span>';
       b.onclick=()=>{show(k);if(matchMedia('(max-width: 820px)').matches)zoom.scrollIntoView({block:'start'})};tray.append(b);
     });show(0);
   };
 }
 filters.firstChild.click();
 el('fabric-prev').onclick=()=>show(index-1);
 el('fabric-next').onclick=()=>show(index+1);
}

// Small, uncompressed OOXML package. Text is always an inline string, never a formula.
function sheetArchive(files){
 const enc=new TextEncoder(),body=[],directory=[];
 let offset=0;
 function header(...values){
   const bytes=[];
   for(const v of values){
    const n=Array.isArray(v)?v[0]:v;
    bytes.push(n&255,n>>>8&255);
    if(Array.isArray(v))bytes.push(n>>>16&255,n>>>24&255);
   }
   return new Uint8Array(bytes);
 }
 for(const [path,xml] of Object.entries(files)){
   const name=enc.encode(path),data=enc.encode(xml);
   let crc=-1;
   for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=crc>>>1^(crc&1?0xedb88320:0)}
   const info=[20,0,0,0,33,[~crc],[data.length],[data.length],name.length,0];
   const local=header([0x04034b50],...info);
   body.push(local,name,data);
   directory.push(header([0x02014b50],20,...info,0,0,0,[0],[offset]),name);
   offset+=local.length+name.length+data.length;
 }
 const n=directory.length/2,size=directory.reduce((s,v)=>s+v.length,0);
 return new Blob([...body,...directory,header([0x06054b50],0,0,n,n,[size],[offset],0)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function makeSheet({style,names,data,res}){
 const escape=v=>String(v).replace(/[\x00-\x08\x0b-\x0c\x0e-\x1f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const rows=[];
 const cell=(value,s=0,formula='')=>({value,s,formula});
 const add=(...cells)=>{
   const r=rows.length+1;
   rows.push(`<row r="${r}" ht="${r===1?32:23}" customHeight="1">`+cells.map((c,i)=>{
     const {value,s,formula}=typeof c==='object'?c:cell(c);
     const attr='r="'+String.fromCharCode(65+i)+r+'" s="'+s+'"';
     return typeof value==='string'?'<c '+attr+' t="inlineStr"><is><t>'+escape(value)+'</t></is></c>':'<c '+attr+'>'+(formula?'<f>'+escape(formula)+'</f>':'')+'<v>'+value+'</v></c>';
   }).join('')+'</row>');
 };
 add(cell('GARMENT COSTING    /    '+style,1));
 add('Quantity · pcs',cell(data.qty,2),'BDT / USD',cell(data.fx,2),'Margin %',cell(data.margin,2),'Commission %',cell(data.commission,2));
 add('Edit pale green cells. Enter percentages as numbers from 0 to 100. Keep margin plus commission below 100.');
 add(...['Item','Rate basis','Usage','Extra %','Rate','Currency','Billed units','Cost USD','USD / piece'].map(v=>cell(v,1)));
 const end=4+data.lines.length;
 data.lines.forEach((l,i)=>{
   const r=5+i,item=res.items[i],gross='C'+r+'*(1+D'+r+'/100)';
   const q={kg:'ROUNDUP(ROUND('+gross+'*$B$2/1000,10),0)',pc:gross+'*$B$2',dz:gross+'*$B$2/12',lot:gross}[l.basis];
   add(cell(names[i],2),{kg:'g → kg',pc:'Piece',dz:'Dozen',lot:'Lot'}[l.basis],cell(l.use,2),cell(l.extra,2),cell(l.rate,2),l.currency,
     cell(item.units,4,q),cell(item.usd,3,'G'+r+'*E'+r+'/IF(F'+r+'="BDT",$D$2,1)'),cell(item.per,4,'H'+r+'/$B$2'));
 });
 const summary=(key,val,formula,s=3)=>add(cell(key,1),cell(val,s,formula));
 summary('Total cost USD',res.total,'SUM(H5:H'+end+')');
 summary('Unit cost USD',res.per,'B'+(end+1)+'/B2',4);
 summary('FOB / pc USD',res.price,'IF(F2+H2>=100,NA(),ROUNDUP(ROUND(B'+(end+2)+'/(1-(F2+H2)/100),10),2))');
 summary('Order value USD',res.sales,'B'+(end+3)+'*B2');
 summary('Commission USD',res.fee,'B'+(end+4)+'*H2/100');
 summary('Profit USD',res.profit,'B'+(end+4)+'-B'+(end+5)+'-B'+(end+1));
 summary('Order value BDT',res.bdt,'B'+(end+4)+'*D2');
 add('Usage is grams or items per garment, or lots for the order. Fabric rounds up by kg. Rates and exchange are user inputs.');
 add('FOB applies to sea or inland waterway delivery. Check the named port and avoid counting overhead twice.');
 const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
 const doc='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const rel='http://schemas.openxmlformats.org/package/2006/relationships';
 const mime='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 return sheetArchive({
  '[Content_Types].xml':`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${mime}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${mime}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}styles+xml"/></Types>`,
  '_rels/.rels':`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${doc}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
  'xl/workbook.xml':`<workbook xmlns="${ns}" xmlns:r="${doc}"><sheets><sheet name="Garment costing" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`,
  'xl/_rels/workbook.xml.rels':`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${doc}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${doc}/styles" Target="styles.xml"/></Relationships>`,
  'xl/styles.xml':`<styleSheet xmlns="${ns}"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.0000"/></numFmts><fonts count="2"><font><sz val="11"/><color rgb="FF133930"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFEDBE"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF164439"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE0F3E9"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5">${[[0,0,0],[1,2,0],[0,3,0],[0,0,4],[0,0,164]].map(([f,b,n])=>`<xf fontId="${f}" fillId="${b}" numFmtId="${n}" borderId="0" xfId="0" applyNumberFormat="1" applyFill="1" applyFont="1" applyAlignment="1"><alignment vertical="center" shrinkToFit="1"/></xf>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
  'xl/worksheets/sheet1.xml':`<worksheet xmlns="${ns}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="1"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[30,18,15,13,15,14,20,21,19].map((v,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+v+'" customWidth="1"/>').join('')}</cols><sheetData>${rows.join('')}</sheetData><mergeCells count="4">${[1,3,end+8,end+9].map(r=>'<mergeCell ref="A'+r+':I'+r+'"/>').join('')}</mergeCells><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="1"/></worksheet>`
 });
}
function downloadSheet(record){
 const csv=encodeReport(record.report,9);
 window.saveTextileReport({name:'Garment-costing.xlsx',csv,book:makeSheet(record)});
}

const views=[
 ['calcs','calculators','#tools',()=>select(0)],['plan','plan','#plan',recalc],
 ['bulletin','bulletin','#bulletin',initBulletin],['costing','costing','#costing',initCosting],
 ['calendar','calendar','#calendar',initCalendar],['gallery','gallery','#gallery',initGallery]
];
const started=new Set();
let ready=false,plannerReady=false;
function switchView(hash){
 const current=views.find(v=>v[2]===hash)||views[0];
 for(const view of views){
   el(view[1]).hidden=view!==current;
   el('show-'+view[0]).setAttribute('aria-pressed',String(view===current));
 }
 document.querySelector('#tools .units-panel').hidden=!['calcs','plan'].includes(current[0]);
 if(!started.has(current)){
   if(current[0]==='calcs')ready=true;
   if(current[0]==='plan')plannerReady=true;
   current[3]();started.add(current);
 }
}
function route(){
 switchView(location.hash);
 if(views.slice(1).some(v=>v[2]===location.hash))document.querySelector('.desk-pick').scrollIntoView({block:'start'});
}
for(const [tab,,hash] of views){
 el('show-'+tab).onclick=()=>{switchView(hash);history.replaceState(null,'',hash)};
 document.querySelectorAll('a[href="'+hash+'"]').forEach(a=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   switchView(hash);
   if(views.slice(1).some(v=>v[2]===hash)){
     e.preventDefault();
     if(location.hash!==hash)history.pushState(null,'',hash);
     route();
   }
 }));
}
window.addEventListener('hashchange',()=>{if(views.some(v=>v[2]===location.hash))route()});
setupDesk();
route();
})();

})();