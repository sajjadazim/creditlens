// SSB KLASS, SIC 2025, English five-digit classification labels; snapshot 2026-12-30.
// https://data.ssb.no/api/klass/v1/classifications/6/codes?from=2026-01-01&to=2027-01-01&language=en
const industryTitles={"01.110":"Growing of cereals, other than rice, leguminous crops and oil seeds","01.120":"Growing of rice","01.130":"Growing of vegetables and melons, roots and tubers","01.140":"Growing of sugar cane","01.150":"Growing of tobacco","01.160":"Growing of fibre crops","01.190":"Growing of other non-perennial crops","01.210":"Growing of grapes","01.220":"Growing of tropical and subtropical fruits","01.230":"Growing of citrus fruits","01.240":"Growing of pome fruits and stone fruits","01.250":"Growing of other tree and bush fruits and nuts","01.260":"Growing of oleaginous fruits","01.270":"Growing of beverage crops","01.280":"Growing of spices, aromatic, drug and pharmaceutical crops","01.290":"Growing of other perennial crops","01.300":"Plant propagation","01.410":"Raising of dairy cattle","01.420":"Raising of other cattle and buffaloes","01.430":"Raising of horses and other equines","01.440":"Raising of camels and camelids","01.451":"Raising of sheep","01.452":"Raising of goats","01.460":"Raising of swine and pigs","01.471":"Farming of laying hens for production of eggs for consumption","01.479":"Raising of other poultry","01.481":"Raising of reindeers","01.489":"Raising of animals n.e.c.","01.500":"Mixed farming","01.610":"Support activities for crop production","01.620":"Support activities for animal production","01.630":"Post-harvest crop activities and seed processing for propagation","01.700":"Hunting, trapping and related service activities","02.100":"Silviculture and other forestry activities","02.200":"Logging","02.300":"Gathering of wild growing non-wood products","02.400":"Support services to forestry","03.110":"Marine fishing","03.120":"Freshwater fishing","03.211":"Operation of marine fish farms","03.212":"Operation of marine hatcheries","03.221":"Operation of freshwater fish farms","03.222":"Operation of freshwater hatcheries","03.300":"Support activities for fishing and aquaculture","05.100":"Mining of hard coal","05.200":"Mining of lignite","06.100":"Extraction of crude petroleum","06.200":"Extraction of natural gas","07.100":"Mining of iron ores","07.210":"Mining of uranium and thorium ores","07.290":"Mining of other non-ferrous metal ores","08.110":"Quarrying of ornamental stone, limestone, gypsum, slate and other stone","08.120":"Operation of gravel and sand pits and mining of clay and kaolin","08.910":"Mining of chemical and fertiliser minerals","08.920":"Extraction of peat","08.930":"Extraction of salt","08.990":"Other mining and quarrying n.e.c.","09.101":"Drilling services for petroleum and natural gas extraction","09.109":"Other support activities for petroleum and natural gas extraction","09.900":"Support activities for other mining and quarrying","10.110":"Processing and preserving of meat, except of poultry meat","10.120":"Processing and preserving of poultry meat","10.130":"Production of meat and poultry meat products","10.201":"Drying and salting of fish","10.202":"Slaughtering of fish, crustaceans and molluscs","10.203":"Freezing and further processing of fish, crustaceans and molluscs","10.310":"Processing and preserving of potatoes","10.320":"Manufacture of fruit and vegetable juice","10.390":"Other processing and preserving of fruit and vegetables","10.410":"Manufacture of oils and fats","10.420":"Manufacture of margarine and similar edible fats","10.510":"Manufacture of dairy products","10.520":"Manufacture of ice cream and other edible ice","10.610":"Manufacture of grain mill products","10.620":"Manufacture of starches and starch products","10.710":"Manufacture of bread; manufacture of fresh pastry goods and cakes","10.720":"Manufacture of rusks, biscuits, preserved pastries and cakes","10.730":"Manufacture of farinaceous products","10.810":"Manufacture of sugar","10.820":"Manufacture of cocoa, chocolate and sugar confectionery","10.830":"Processing of tea and coffee","10.840":"Manufacture of condiments and seasonings","10.850":"Manufacture of prepared meals and dishes","10.860":"Manufacture of homogenised food preparations and dietetic food","10.890":"Manufacture of other food products n.e.c.","10.911":"Manufacture of prepared feeds for farm animals in agriculture","10.912":"Manufacture of prepared feeds for farm animals in aquaculture","10.920":"Manufacture of prepared pet foods","11.010":"Distilling, rectifying and blending of spirits","11.020":"Manufacture of wine from grape","11.030":"Manufacture of cider and other fermented fruit beverages","11.040":"Manufacture of other non-distilled fermented beverages","11.050":"Manufacture of beer","11.060":"Manufacture of malt","11.070":"Manufacture of soft drinks and bottled waters","12.000":"Manufacture of tobacco products","13.100":"Preparation and spinning of textile fibres","13.200":"Weaving of textiles","13.300":"Finishing of textiles","13.910":"Manufacture of knitted and crocheted fabrics","13.920":"Manufacture of household textiles and made-up furnishing articles","13.930":"Manufacture of carpets and rugs","13.940":"Manufacture of cordage, rope, twine and netting","13.950":"Manufacture of non-wovens and non-woven articles","13.960":"Manufacture of other technical and industrial textiles","13.990":"Manufacture of other textiles n.e.c.","14.100":"Manufacture of knitted and crocheted apparel","14.210":"Manufacture of outerwear","14.220":"Manufacture of underwear","14.230":"Manufacture of workwear","14.240":"Manufacture of leather clothes and fur apparel","14.290":"Manufacture of other wearing apparel and accessories n.e.c.","15.110":"Tanning, dressing, dyeing of leather and fur","15.120":"Manufacture of luggage, handbags, saddlery and harness of any material","15.200":"Manufacture of footwear","16.110":"Sawmilling and planing of wood","16.120":"Processing and finishing of wood","16.210":"Manufacture of veneer sheets and wood-based panels","16.220":"Manufacture of assembled parquet floors","16.230":"Manufacture of other builders' carpentry and joinery","16.240":"Manufacture of wooden containers","16.250":"Manufacture of doors and windows of wood","16.260":"Manufacture of solid fuels from vegetable biomass","16.270":"Finishing of wooden products","16.280":"Manufacture of other products of wood and articles of cork, straw and plaiting materials","17.110":"Manufacture of pulp","17.120":"Manufacture of paper and paperboard","17.210":"Manufacture of corrugated paper, paperboard and containers of paper and paperboard","17.220":"Manufacture of household and sanitary goods and of toilet requisites","17.230":"Manufacture of paper stationery","17.240":"Manufacture of wallpaper","17.250":"Manufacture of other articles of paper and paperboard","18.110":"Printing of newspapers","18.120":"Other printing","18.130":"Pre-press and pre-media services","18.140":"Binding and related services","18.200":"Reproduction of recorded media","19.100":"Manufacture of coke oven products","19.200":"Manufacture of refined petroleum products and fossil fuel products","20.110":"Manufacture of industrial gases","20.120":"Manufacture of dyes and pigments","20.130":"Manufacture of other inorganic basic chemicals","20.140":"Manufacture of other organic basic chemicals","20.150":"Manufacture of fertilisers and nitrogen compounds","20.160":"Manufacture of plastics in primary forms","20.170":"Manufacture of synthetic rubber in primary forms","20.200":"Manufacture of pesticides, disinfectants and other agrochemical products","20.300":"Manufacture of paints, varnishes and similar coatings, printing ink and mastics","20.410":"Manufacture of soap and detergents, cleaning and polishing preparations","20.420":"Manufacture of perfume and toilet preparations","20.510":"Manufacture of liquid biofuels","20.590":"Manufacture of other chemical products n.e.c.","20.600":"Manufacture of man-made fibres","21.100":"Manufacture of basic pharmaceutical products","21.200":"Manufacture of pharmaceutical preparations","22.110":"Manufacture, retreading and rebuilding of rubber tyres and manufacture of tubes","22.120":"Manufacture of other rubber products","22.210":"Manufacture of plastic plates, sheets, tubes and profiles","22.220":"Manufacture of plastic packing goods","22.230":"Manufacture of doors and windows of plastic","22.240":"Manufacture of builders’ ware of plastic","22.250":"Processing and finishing of plastic products","22.260":"Manufacture of other plastic products","23.110":"Manufacture of flat glass","23.120":"Shaping and processing of flat glass","23.130":"Manufacture of hollow glass","23.140":"Manufacture of glass fibres","23.150":"Manufacture and processing of other glass, including technical glassware","23.200":"Manufacture of refractory products","23.310":"Manufacture of ceramic tiles and flags","23.320":"Manufacture of bricks, tiles and construction products, in baked clay","23.410":"Manufacture of ceramic household and ornamental articles","23.420":"Manufacture of ceramic sanitary fixtures","23.430":"Manufacture of ceramic insulators and insulating fittings","23.440":"Manufacture of other technical ceramic products","23.450":"Manufacture of other ceramic products","23.510":"Manufacture of cement","23.520":"Manufacture of lime and plaster","23.610":"Manufacture of concrete products for construction purposes","23.620":"Manufacture of plaster products for construction purposes","23.630":"Manufacture of ready-mixed concrete","23.640":"Manufacture of mortars","23.650":"Manufacture of fibre cement","23.660":"Manufacture of other articles of concrete, cement and plaster","23.700":"Cutting, shaping and finishing of stone","23.910":"Manufacture of abrasive products","23.990":"Manufacture of other non-metallic mineral products n.e.c.","24.100":"Manufacture of basic iron and steel and of ferro-alloys","24.200":"Manufacture of tubes, pipes, hollow profiles and related fittings, of steel","24.310":"Cold drawing of bars","24.320":"Cold rolling of narrow strip","24.330":"Cold forming or folding","24.340":"Cold drawing of wire","24.410":"Precious metals production","24.420":"Aluminium production","24.430":"Lead, zinc and tin production","24.440":"Copper production","24.450":"Other non-ferrous metal production","24.460":"Processing of nuclear fuel","24.510":"Casting of iron","24.520":"Casting of steel","24.530":"Casting of light metals","24.540":"Casting of other non-ferrous metals","25.110":"Manufacture of metal structures and parts of structures","25.120":"Manufacture of doors and windows of metal","25.210":"Manufacture of central heating radiators, steam generators and boilers","25.220":"Manufacture of other tanks, reservoirs and containers of metal","25.300":"Manufacture of weapons and ammunition","25.400":"Forging and shaping metal and powder metallurgy","25.510":"Coating of metals","25.520":"Heat treatment of metals","25.530":"Machining of metals","25.610":"Manufacture of cutlery","25.620":"Manufacture of locks and hinges","25.630":"Manufacture of tools","25.910":"Manufacture of steel drums and similar containers","25.920":"Manufacture of light metal packaging","25.930":"Manufacture of wire products, chain and springs","25.940":"Manufacture of fasteners and screw machine products","25.990":"Manufacture of other fabricated metal products n.e.c.","26.110":"Manufacture of electronic components","26.120":"Manufacture of loaded electronic boards","26.200":"Manufacture of computers and peripheral equipment","26.300":"Manufacture of communication equipment","26.400":"Manufacture of consumer electronics","26.510":"Manufacture of instruments and appliances for measuring, testing and navigation","26.520":"Manufacture of watches and clocks","26.600":"Manufacture of irradiation, electromedical and electrotherapeutic equipment","26.700":"Manufacture of optical instruments, magnetic and optical media and photographic equipment","27.110":"Manufacture of electric motors, generators and transformers","27.120":"Manufacture of electricity distribution and control apparatus","27.200":"Manufacture of batteries and accumulators","27.310":"Manufacture of fibre optic cables","27.320":"Manufacture of other electronic and electric wires and cables","27.330":"Manufacture of wiring devices","27.400":"Manufacture of lighting equipment","27.510":"Manufacture of electric domestic appliances","27.520":"Manufacture of non-electric domestic appliances","27.900":"Manufacture of other electrical equipment","28.110":"Manufacture of engines and turbines, except aircraft, vehicle and cycle engines","28.120":"Manufacture of fluid power equipment","28.130":"Manufacture of other pumps and compressors","28.140":"Manufacture of other taps and valves","28.150":"Manufacture of bearings, gears, gearing and driving elements","28.210":"Manufacture of ovens, furnaces and permanent household heating equipment","28.220":"Manufacture of lifting and handling equipment","28.230":"Manufacture of office machinery and equipment, except computers and peripheral equipment","28.240":"Manufacture of power-driven hand tools","28.250":"Manufacture of non-domestic air conditioning equipment","28.290":"Manufacture of other general-purpose machinery n.e.c.","28.300":"Manufacture of agricultural and forestry machinery","28.410":"Manufacture of metal forming machinery and machine tools for metal work","28.420":"Manufacture of other machine tools","28.910":"Manufacture of machinery for metallurgy","28.920":"Manufacture of machinery for mining, quarrying and construction","28.930":"Manufacture of machinery for food, beverage and tobacco processing","28.940":"Manufacture of machinery for textile, apparel and leather production","28.950":"Manufacture of machinery for paper and paperboard production","28.960":"Manufacture of plastics and rubber machinery","28.970":"Manufacture of additive manufacturing machinery","28.990":"Manufacture of other special-purpose machinery n.e.c.","29.100":"Manufacture of motor vehicles","29.200":"Manufacture of bodies and coachwork for motor vehicles; manufacture of trailers and semi-trailers","29.310":"Manufacture of electrical and electronic equipment for motor vehicles","29.320":"Manufacture of other parts and accessories for motor vehicles","30.110":"Building of civilian ships and floating structures","30.120":"Building of pleasure and sporting boats","30.130":"Building of military ships and vessels","30.200":"Manufacture of railway locomotives and rolling stock","30.310":"Manufacture of civilian air and spacecraft and related machinery","30.320":"Manufacture of military air and spacecraft and related machinery","30.400":"Manufacture of military fighting vehicles","30.910":"Manufacture of motorcycles","30.920":"Manufacture of bicycles and invalid carriages","30.990":"Manufacture of other transport equipment n.e.c.","31.000":"Manufacture of furniture","32.110":"Striking of coins","32.120":"Manufacture of jewellery and related articles","32.130":"Manufacture of imitation jewellery and related articles","32.200":"Manufacture of musical instruments","32.300":"Manufacture of sports goods","32.400":"Manufacture of games and toys","32.500":"Manufacture of medical and dental instruments and supplies","32.910":"Manufacture of brooms and brushes","32.990":"Other manufacturing n.e.c.","33.110":"Repair and maintenance of fabricated metal products","33.120":"Repair and maintenance of machinery","33.130":"Repair and maintenance of electronic and optical equipment","33.140":"Repair and maintenance of electrical equipment","33.150":"Repair and maintenance of civilian ships and boats","33.160":"Repair and maintenance of civilian air and spacecraft","33.170":"Repair and maintenance of other civilian transport equipment","33.180":"Repair and maintenance of military fighting vehicles, ships, boats, air and spacecraft","33.190":"Repair and maintenance of other equipment","33.200":"Installation of industrial machinery and equipment","35.110":"Production of electricity from non-renewable sources","35.121":"Production of electricity from hydropower","35.122":"Production of electricity from wind power","35.123":"Production of electricity from solar power","35.129":"Production of electricity from renewable sources n.e.c.","35.130":"Transmission of electricity","35.140":"Distribution of electricity","35.150":"Trade of electricity","35.160":"Storage of electricity","35.210":"Manufacture of gas","35.220":"Distribution of gaseous fuels through mains","35.230":"Trade of gas through mains","35.240":"Storage of gas as part of network supply services","35.300":"Steam and air conditioning supply","35.400":"Activities of brokers and agents for electric power and natural gas","36.000":"Water collection, treatment and supply","37.000":"Sewerage","38.110":"Collection of non-hazardous waste","38.120":"Collection of hazardous waste","38.210":"Materials recovery","38.220":"Energy recovery","38.230":"Other waste recovery","38.310":"Incineration without energy recovery","38.320":"Landfilling or permanent storage","38.330":"Other waste disposal","39.000":"Remediation activities and other waste management service activities","41.000":"Construction of residential and non-residential buildings","42.110":"Construction of roads and motorways","42.120":"Construction of railways and underground railways","42.130":"Construction of bridges and tunnels","42.210":"Construction of utility projects for fluids","42.221":"Construction of utility projects for electricity and telecommunications at sea","42.222":"Construction of utility projects for electricity and telecommunications on land","42.910":"Construction of water projects","42.990":"Construction of other civil engineering projects n.e.c.","43.110":"Demolition","43.120":"Site preparation","43.130":"Test drilling and boring","43.210":"Electrical installation","43.221":"Plumbing installation","43.222":"Refrigeration installation, heat pump installation and installation of fireplaces","43.223":"Ventilation installation","43.230":"Installation of insulation","43.240":"Other construction installation","43.310":"Plastering","43.320":"Joinery installation","43.330":"Floor and wall covering","43.340":"Painting and glazing","43.350":"Other building completion and finishing","43.410":"Roofing activities","43.420":"Other specialised construction activities in construction of buildings","43.500":"Specialised construction activities in civil engineering","43.600":"Intermediation service activities for specialised construction services","43.910":"Masonry and bricklaying activities","43.990":"Other specialised construction activities n.e.c.","46.110":"Activities of agents involved in the wholesale of agricultural raw materials, live animals, textile raw materials and semi-finished goods","46.120":"Activities of agents involved in the wholesale of fuels, ores, metals and industrial chemicals","46.130":"Activities of agents involved in the wholesale of timber and building materials","46.140":"Activities of agents involved in the wholesale of machinery, industrial equipment, ships and aircraft","46.150":"Activities of agents involved in the wholesale of furniture, household goods, hardware and ironmongery","46.160":"Activities of agents involved in the wholesale of textiles, clothing, fur, footwear and leather goods","46.170":"Activities of agents involved in the wholesale of food, beverages and tobacco","46.180":"Activities of agents involved in the wholesale of other particular products","46.190":"Activities of agents involved in non-specialised wholesale","46.210":"Wholesale of grain, unmanufactured tobacco, seeds and animal feeds","46.220":"Wholesale of flowers and plants","46.230":"Wholesale of live animals","46.240":"Wholesale of hides, skins and leather","46.310":"Wholesale of fruit and vegetables","46.321":"Wholesale of meat and meat products","46.322":"Wholesale of fish, crustaceans and molluscs","46.330":"Wholesale of dairy products, eggs and edible oils and fats","46.340":"Wholesale of beverages","46.350":"Wholesale of tobacco products","46.360":"Wholesale of sugar and chocolate and sugar confectionery","46.370":"Wholesale of coffee, tea, cocoa and spices","46.380":"Wholesale of other food","46.390":"Non-specialised wholesale of food, beverages and tobacco","46.410":"Wholesale of textiles","46.420":"Wholesale of clothing and footwear","46.430":"Wholesale of electrical household appliances","46.440":"Wholesale of china and glassware and cleaning materials","46.450":"Wholesale of perfume and cosmetics","46.460":"Wholesale of pharmaceutical and medical goods","46.470":"Wholesale of household, office and shop furniture, carpets and lighting equipment","46.480":"Wholesale of watches and jewellery","46.490":"Wholesale of other household goods","46.500":"Wholesale of information and communication equipment","46.610":"Wholesale of agricultural machinery, equipment and supplies","46.620":"Wholesale of machine tools","46.630":"Wholesale of mining, construction and civil engineering machinery","46.640":"Wholesale of other machinery and equipment","46.710":"Wholesale of motor vehicles","46.720":"Wholesale of motor vehicle parts and accessories","46.730":"Wholesale of motorcycles, motorcycle parts and accessories","46.810":"Wholesale of solid, liquid and gaseous fuels and related products","46.820":"Wholesale of metals and metal ores","46.830":"Wholesale of wood, construction materials and sanitary equipment","46.840":"Wholesale of hardware, plumbing and heating equipment and supplies","46.850":"Wholesale of chemical products","46.860":"Wholesale of other intermediate products","46.870":"Wholesale of waste and scrap","46.890":"Other specialised wholesale n.e.c.","46.900":"Non-specialised wholesale trade","47.110":"Non-specialised retail sale of predominately food, beverages or tobacco","47.120":"Other non-specialised retail sale","47.210":"Retail sale of fruit and vegetables","47.220":"Retail sale of meat and meat products","47.230":"Retail sale of fish, crustaceans and molluscs","47.240":"Retail sale of bread, cake and confectionery","47.250":"Retail sale of beverages","47.260":"Retail sale of tobacco products","47.270":"Retail sale of other food","47.300":"Retail sale of automotive fuel","47.400":"Retail sale of information and communication equipment","47.510":"Retail sale of textiles","47.520":"Retail sale of hardware, building materials, paints and glass","47.530":"Retail sale of carpets, rugs, wall and floor coverings","47.540":"Retail sale of electrical household appliances","47.551":"Retail sale of furniture, including mattresses and box springs","47.552":"Retail sale of articles for lighting","47.553":"Retail sale of household utensils, cutlery, crockery, glassware, tableware, china and pottery","47.559":"Retail sale of household articles and equipment n.e.c.","47.610":"Retail sale of books","47.620":"Retail sale of newspapers, and other periodical publications and stationery","47.631":"Retail sale of sports equipment","47.632":"Retail sale of pleasure boats and equipment","47.640":"Retail sale of games and toys","47.690":"Retail sale of cultural and recreational goods n.e.c.","47.710":"Retail sale of clothing","47.720":"Retail sale of footwear and leather goods","47.730":"Retail sale of pharmaceutical products","47.740":"Retail sale of medical and orthopaedic goods","47.750":"Retail sale of cosmetic and toilet articles","47.761":"Retail sale of flowers, plants, seeds and fertilisers","47.762":"Retail sale of pets and pet food","47.770":"Retail sale of watches and jewellery","47.780":"Retail sale of other new goods","47.790":"Retail sale of second-hand goods","47.810":"Retail sale of motor vehicles","47.820":"Retail sale of motor vehicle parts and accessories","47.830":"Retail sale of motorcycles, motorcycle parts and accessories","47.910":"Intermediation service activities for non-specialised retail sale","47.920":"Intermediation service activities for specialised retail sale","49.110":"Passenger heavy rail transport","49.120":"Other passenger rail transport","49.200":"Freight rail transport","49.310":"Scheduled passenger transport by road","49.320":"Non-scheduled passenger transport by road","49.330":"On-demand passenger transport service activities by vehicle with driver","49.340":"Passenger transport by cableways and ski lifts","49.390":"Other passenger land transport n.e.c.","49.410":"Freight transport by road","49.420":"Removal services","49.500":"Transport via pipeline","50.101":"Passenger ocean transport","50.102":"Scheduled long distance passenger transport in coastal waters","50.109":"Other passenger transport in coastal waters","50.201":"Freight ocean transport","50.202":"Freight coastal transport","50.203":"Supply and other sea transport offshore services","50.300":"Inland passenger water transport","50.400":"Inland freight water transport","51.100":"Passenger air transport","51.210":"Freight air transport","51.220":"Space transport","52.100":"Warehousing and storage","52.211":"Central agencies for goods and transportation procurement","52.212":"Operation of car parks and garages","52.219":"Other services incidental to land transport n.e.c.","52.220":"Service activities incidental to water transportation","52.230":"Service activities incidental to air transportation","52.240":"Cargo handling","52.250":"Logistics service activities","52.260":"Other support activities for transportation","52.311":"Intermediation service activities for freight transportation by ship","52.312":"Intermediation service activities for freight transportation by railway, aircraft or on roads","52.320":"Intermediation service activities for passenger transportation","53.100":"Postal activities under universal service obligation","53.200":"Other postal and courier activities","53.300":"Intermediation service activities for postal and courier activities","55.100":"Hotels and similar accommodation","55.200":"Holiday and other short-stay accommodation","55.300":"Camping grounds and recreational vehicle parks","55.400":"Intermediation service activities for accommodation","55.900":"Other accommodation","56.110":"Restaurant activities","56.120":"Mobile food service activities","56.210":"Event catering activities","56.220":"Contract catering service activities and other food service activities","56.300":"Beverage serving activities","56.400":"Intermediation service activities for food and beverage services activities","58.110":"Publishing of books","58.120":"Publishing of newspapers","58.130":"Publishing of journals and periodicals","58.190":"Other publishing activities, except software publishing","58.210":"Publishing of video games","58.290":"Other software publishing","59.110":"Motion picture, video and television programme production activities","59.120":"Motion picture, video and television programme post-production activities","59.130":"Motion picture and video distribution activities","59.140":"Motion picture projection activities","59.200":"Sound recording and music publishing activities","60.100":"Radio broadcasting and audio distribution activities","60.200":"Television programming, broadcasting and video distribution activities","60.310":"News agency activities","60.390":"Other content distribution activities","61.100":"Wired, wireless, and satellite telecommunication activities","61.200":"Telecommunication reselling activities and intermediation service activities for telecommunication","61.900":"Other telecommunication activities","62.100":"Computer programming activities","62.200":"Computer consultancy and computer facilities management activities","62.900":"Other information technology and computer service activities","63.100":"Computing infrastructure, data processing, hosting and related activities","63.910":"Web search portal activities","63.920":"Other information service activities","64.110":"Central banking","64.190":"Other monetary intermediation","64.210":"Activities of holding companies","64.220":"Activities of financing conduits","64.311":"Unit trusts","64.312":"Other investment companies, except captive companies","64.321":"Charities which do not distribute means themselves","64.322":"Venture and development capital companies","64.323":"Other captive investment companies","64.910":"Financial leasing","64.920":"Other credit granting","64.990":"Other financial service activities, except insurance and pension funding n.e.c.","65.110":"Life insurance","65.120":"Non-life insurance","65.200":"Reinsurance","65.300":"Pension funding","66.110":"Administration of financial markets","66.120":"Security and commodity contracts brokerage","66.190":"Other activities auxiliary to financial services, except insurance and pension funding","66.210":"Risk and damage evaluation","66.220":"Activities of insurance agents and brokers","66.290":"Activities auxiliary to insurance and pension funding n.e.c.","66.300":"Fund management activities","68.110":"Buying and selling of own real estate","68.120":"Development of building projects","68.200":"Rental and operating of own or leased real estate","68.310":"Intermediation service activities for real estate activities","68.320":"Other real estate activities on a fee or contract basis","69.100":"Legal activities","69.201":"Auditing","69.202":"Accounting and bookkeeping","69.203":"Tax consultancy activity","70.100":"Activities of head offices","70.200":"Business and other management consultancy activities","71.110":"Architectural activities","71.121":"Civil engineering activities","71.122":"Geological surveying","71.123":"Preparation of maps and surveying","71.129":"Other technical consultancy","71.200":"Technical testing and analysis","72.100":"Research and experimental development on natural sciences and engineering","72.200":"Research and experimental development on social sciences and humanities","73.110":"Activities of advertising agencies","73.120":"Media representation","73.200":"Market research and public opinion polling","73.300":"Public relations and communication activities","74.110":"Industrial product and fashion design activities","74.120":"Graphic design and visual communication activities","74.130":"Interior design activities","74.140":"Other specialised design activities","74.200":"Photographic activities","74.300":"Translation and interpretation activities","74.910":"Patent brokering and marketing service activities","74.990":"All other professional, scientific and technical activities n.e.c.","75.000":"Veterinary activities","77.110":"Rental and leasing of cars and light motor vehicles","77.120":"Rental and leasing of trucks","77.210":"Rental and leasing of recreational and sports goods","77.220":"Rental and leasing of other personal and household goods","77.310":"Rental and leasing of agricultural machinery and equipment","77.320":"Rental and leasing of construction and civil engineering machinery and equipment","77.330":"Rental and leasing of office machinery, equipment and computers","77.340":"Rental and leasing of water transport equipment","77.350":"Rental and leasing of air transport equipment","77.390":"Rental and leasing of other machinery, equipment and tangible goods n.e.c.","77.400":"Leasing of intellectual property and similar products, except copyrighted works","77.510":"Intermediation service activities for rental and leasing of cars, motorhomes and trailers","77.520":"Intermediation service activities for rental and leasing of other tangible goods and non-financial intangible assets","78.100":"Activities of employment placement agencies","78.200":"Temporary employment agency activities and other human resource provisions","79.110":"Travel agency activities","79.121":"Activities of excursion and event organisers","79.122":"Other tour operator activities","79.901":"Activities of tourist offices and destination marketing organisations","79.902":"Activities of tour guides","80.010":"Investigation and private security activities","80.090":"Security activities n.e.c.","81.100":"Combined facilities support activities","81.210":"General cleaning of buildings","81.220":"Other building and industrial cleaning activities","81.230":"Other cleaning activities","81.300":"Landscape service activities","82.100":"Office administrative and support activities","82.200":"Activities of call centres","82.300":"Organisation of conventions and trade shows","82.400":"Intermediation service activities for business support service activities n.e.c.","82.910":"Activities of collection agencies and credit bureaus","82.920":"Packaging activities","82.990":"Other business support service activities n.e.c.","84.110":"General public administration activities","84.120":"Regulation of health care, education, cultural services and other social services","84.130":"Regulation of and contribution to more efficient operation of businesses","84.210":"Foreign affairs","84.220":"Defence activities","84.230":"Justice and judicial activities","84.240":"Public order and safety activities","84.250":"Fire service activities","84.300":"Compulsory social security activities","85.100":"Pre-primary education","85.201":"General primary education","85.202":"Special education at primary level","85.310":"General secondary education","85.320":"Vocational secondary education","85.330":"Post-secondary non-tertiary education","85.401":"Education at universities","85.402":"Education at specialised university institutions","85.403":"Education at other colleges","85.404":"Tertiary vocational education","85.510":"Sports and recreation education","85.521":"Cultural education for children and young people","85.529":"Other cultural education","85.531":"Education at authorised driving schools","85.532":"Miscellaneous vehicular training excluding authorised driving schools","85.591":"Folk high school education","85.592":"Education in the form of labour market training/work-oriented courses","85.593":"Activities of adult education centres and adult education associations","85.594":"Private tuition","85.595":"Religious education","85.596":"Activities at camp schools","85.597":"Other education activities","85.610":"Intermediation service activities for courses and tutors","85.691":"Educational and psychological counselling service (EPS)","85.692":"Activities of special education resource centres and non-EPS services","85.699":"Other educational support services n.e.c.","86.101":"General hospital activities","86.102":"Psychiatric hospital activities for adults","86.103":"Specialised substance abuse treatment","86.104":"Psychiatric hospital activities for children and adolescents","86.210":"General medical practice activities","86.221":"Activities of specialist physicians, other than psychiatrists","86.222":"Activities of psychiatrists","86.230":"Dental practice care activities","86.910":"Diagnostic imaging services and medical laboratory activities","86.921":"Patient transportation by ambulance, except by air","86.922":"Air ambulance patient transportation by aircraft or helicopter","86.930":"Activities of psychologists and psychotherapists, except medical doctors","86.941":"Nursing and other human health services at patients' homes","86.942":"Maternal and child health care and school health activities","86.950":"Physiotherapy activities","86.960":"Traditional, complementary and alternative medicine activities","86.970":"Intermediation service activities for medical, dental and other human health services","86.991":"Activities of orthopedists and chiropodists","86.992":"Preventive health care activities","86.993":"Other health services","87.101":"Specialised residential nursing care activities","87.102":"Nursing care activities in nursing homes","87.103":"Municipal acute bed unit activities","87.104":"Nursing care activities in facilities for short-term respite care","87.105":"Nursing care activities in children's homes","87.106":"Nursing care activities in co-located care homes and similar","87.201":"Residential care activities for persons living with or having a diagnosis of a mental illness and/or substance abuse","87.202":"Residential care activities for persons living with or having a diagnosis of intellectual disability","87.300":"Residential care activities for older persons or persons with physical disabilities","87.910":"Intermediation service activities for residential care activities","87.991":"Activities in child welfare institutions","87.992":"Activities in reception centres for asylum seekers","87.999":"Residential care activities in other types of accommodation n.e.c.","88.101":"Practical assistance in the home","88.102":"Day care activities adapted to specific target groups","88.103":"Activities in centres for the elderly","88.104":"User-controlled personal assistance","88.105":"Respite care activities without accommodation","88.106":"Personal support contact and visiting services","88.910":"Child day-care activities","88.991":"Child welfare services","88.992":"Family counselling services","88.993":"Work training and permanently adapted work","88.994":"Welfare services for vulnerable groups","88.995":"Services provided through social services offices","88.996":"Other unspecified social services without accommodation","90.111":"Arts creation activities in literature","90.112":"Arts creation activities in musical composition","90.120":"Visual arts creation activities","90.130":"Other arts creation activities","90.201":"Performing arts activities in music","90.202":"Performing arts activities in dramatic arts","90.209":"Other performing arts activities","90.310":"Operation of arts facilities and sites","90.390":"Other support activities to arts and performing arts","91.111":"Public library activities","91.112":"Special and research library activities","91.120":"Archive activities","91.211":"Art museum activities","91.212":"Cultural history museum activities","91.213":"Natural history, technological and science history museum activities","91.220":"Historical site and monument activities","91.300":"Conservation, restoration and other support activities for cultural heritage","91.410":"Botanical and zoological garden activities","91.420":"Nature reserve activities","92.000":"Gambling and betting activities","93.110":"Operation of sports facilities","93.120":"Activities of sports clubs","93.130":"Activities of fitness centres","93.190":"Sports activities n.e.c.","93.210":"Activities of amusement parks and theme parks","93.291":"Activities of adventure companies","93.292":"Other recreational activities","94.110":"Activities of business and employers membership organisations","94.120":"Activities of professional membership organisations","94.200":"Activities of trade unions","94.910":"Activities of religious organisations","94.920":"Activities of political organisations","94.991":"Activities of charities which distribute means themselves","94.992":"Other activities of other membership organisations","95.100":"Repair and maintenance of computers and communication equipment","95.210":"Repair and maintenance of consumer electronics","95.220":"Repair and maintenance of household appliances and home and garden equipment","95.230":"Repair and maintenance of footwear and leather goods","95.240":"Repair and maintenance of furniture and home furnishings","95.250":"Repair and maintenance of watches, clocks and jewellery","95.290":"Repair and maintenance of personal and household goods n.e.c.","95.310":"Repair and maintenance of motor vehicles","95.320":"Repair and maintenance of motorcycles","95.400":"Intermediation service activities for repair and maintenance of computers, personal and household goods, and motor vehicles and motorcycles","96.100":"Washing and cleaning of textile and fur products","96.210":"Hairdressing and barber activities","96.220":"Beauty care and other beauty treatment activities","96.230":"Day spa, sauna and steam bath activities","96.300":"Funeral and related activities","96.400":"Intermediation service activities for personal services","96.910":"Provision of domestic personal service activities","96.990":"Other personal service activities n.e.c.","97.001":"Activities of housing cooperatives","97.002":"Other activities of households as employers of domestic personnel","98.100":"Undifferentiated goods-producing activities of private households for own use","98.200":"Undifferentiated service-producing activities of private households for own use","99.000":"Activities of extraterritorial organisations and bodies"}
const industrySections={"01.110":"A","01.120":"A","01.130":"A","01.140":"A","01.150":"A","01.160":"A","01.190":"A","01.210":"A","01.220":"A","01.230":"A","01.240":"A","01.250":"A","01.260":"A","01.270":"A","01.280":"A","01.290":"A","01.300":"A","01.410":"A","01.420":"A","01.430":"A","01.440":"A","01.451":"A","01.452":"A","01.460":"A","01.471":"A","01.479":"A","01.481":"A","01.489":"A","01.500":"A","01.610":"A","01.620":"A","01.630":"A","01.700":"A","02.100":"A","02.200":"A","02.300":"A","02.400":"A","03.110":"A","03.120":"A","03.211":"A","03.212":"A","03.221":"A","03.222":"A","03.300":"A","05.100":"B","05.200":"B","06.100":"B","06.200":"B","07.100":"B","07.210":"B","07.290":"B","08.110":"B","08.120":"B","08.910":"B","08.920":"B","08.930":"B","08.990":"B","09.101":"B","09.109":"B","09.900":"B","10.110":"C","10.120":"C","10.130":"C","10.201":"C","10.202":"C","10.203":"C","10.310":"C","10.320":"C","10.390":"C","10.410":"C","10.420":"C","10.510":"C","10.520":"C","10.610":"C","10.620":"C","10.710":"C","10.720":"C","10.730":"C","10.810":"C","10.820":"C","10.830":"C","10.840":"C","10.850":"C","10.860":"C","10.890":"C","10.911":"C","10.912":"C","10.920":"C","11.010":"C","11.020":"C","11.030":"C","11.040":"C","11.050":"C","11.060":"C","11.070":"C","12.000":"C","13.100":"C","13.200":"C","13.300":"C","13.910":"C","13.920":"C","13.930":"C","13.940":"C","13.950":"C","13.960":"C","13.990":"C","14.100":"C","14.210":"C","14.220":"C","14.230":"C","14.240":"C","14.290":"C","15.110":"C","15.120":"C","15.200":"C","16.110":"C","16.120":"C","16.210":"C","16.220":"C","16.230":"C","16.240":"C","16.250":"C","16.260":"C","16.270":"C","16.280":"C","17.110":"C","17.120":"C","17.210":"C","17.220":"C","17.230":"C","17.240":"C","17.250":"C","18.110":"C","18.120":"C","18.130":"C","18.140":"C","18.200":"C","19.100":"C","19.200":"C","20.110":"C","20.120":"C","20.130":"C","20.140":"C","20.150":"C","20.160":"C","20.170":"C","20.200":"C","20.300":"C","20.410":"C","20.420":"C","20.510":"C","20.590":"C","20.600":"C","21.100":"C","21.200":"C","22.110":"C","22.120":"C","22.210":"C","22.220":"C","22.230":"C","22.240":"C","22.250":"C","22.260":"C","23.110":"C","23.120":"C","23.130":"C","23.140":"C","23.150":"C","23.200":"C","23.310":"C","23.320":"C","23.410":"C","23.420":"C","23.430":"C","23.440":"C","23.450":"C","23.510":"C","23.520":"C","23.610":"C","23.620":"C","23.630":"C","23.640":"C","23.650":"C","23.660":"C","23.700":"C","23.910":"C","23.990":"C","24.100":"C","24.200":"C","24.310":"C","24.320":"C","24.330":"C","24.340":"C","24.410":"C","24.420":"C","24.430":"C","24.440":"C","24.450":"C","24.460":"C","24.510":"C","24.520":"C","24.530":"C","24.540":"C","25.110":"C","25.120":"C","25.210":"C","25.220":"C","25.300":"C","25.400":"C","25.510":"C","25.520":"C","25.530":"C","25.610":"C","25.620":"C","25.630":"C","25.910":"C","25.920":"C","25.930":"C","25.940":"C","25.990":"C","26.110":"C","26.120":"C","26.200":"C","26.300":"C","26.400":"C","26.510":"C","26.520":"C","26.600":"C","26.700":"C","27.110":"C","27.120":"C","27.200":"C","27.310":"C","27.320":"C","27.330":"C","27.400":"C","27.510":"C","27.520":"C","27.900":"C","28.110":"C","28.120":"C","28.130":"C","28.140":"C","28.150":"C","28.210":"C","28.220":"C","28.230":"C","28.240":"C","28.250":"C","28.290":"C","28.300":"C","28.410":"C","28.420":"C","28.910":"C","28.920":"C","28.930":"C","28.940":"C","28.950":"C","28.960":"C","28.970":"C","28.990":"C","29.100":"C","29.200":"C","29.310":"C","29.320":"C","30.110":"C","30.120":"C","30.130":"C","30.200":"C","30.310":"C","30.320":"C","30.400":"C","30.910":"C","30.920":"C","30.990":"C","31.000":"C","32.110":"C","32.120":"C","32.130":"C","32.200":"C","32.300":"C","32.400":"C","32.500":"C","32.910":"C","32.990":"C","33.110":"C","33.120":"C","33.130":"C","33.140":"C","33.150":"C","33.160":"C","33.170":"C","33.180":"C","33.190":"C","33.200":"C","35.110":"D","35.121":"D","35.122":"D","35.123":"D","35.129":"D","35.130":"D","35.140":"D","35.150":"D","35.160":"D","35.210":"D","35.220":"D","35.230":"D","35.240":"D","35.300":"D","35.400":"D","36.000":"E","37.000":"E","38.110":"E","38.120":"E","38.210":"E","38.220":"E","38.230":"E","38.310":"E","38.320":"E","38.330":"E","39.000":"E","41.000":"F","42.110":"F","42.120":"F","42.130":"F","42.210":"F","42.221":"F","42.222":"F","42.910":"F","42.990":"F","43.110":"F","43.120":"F","43.130":"F","43.210":"F","43.221":"F","43.222":"F","43.223":"F","43.230":"F","43.240":"F","43.310":"F","43.320":"F","43.330":"F","43.340":"F","43.350":"F","43.410":"F","43.420":"F","43.500":"F","43.600":"F","43.910":"F","43.990":"F","46.110":"G","46.120":"G","46.130":"G","46.140":"G","46.150":"G","46.160":"G","46.170":"G","46.180":"G","46.190":"G","46.210":"G","46.220":"G","46.230":"G","46.240":"G","46.310":"G","46.321":"G","46.322":"G","46.330":"G","46.340":"G","46.350":"G","46.360":"G","46.370":"G","46.380":"G","46.390":"G","46.410":"G","46.420":"G","46.430":"G","46.440":"G","46.450":"G","46.460":"G","46.470":"G","46.480":"G","46.490":"G","46.500":"G","46.610":"G","46.620":"G","46.630":"G","46.640":"G","46.710":"G","46.720":"G","46.730":"G","46.810":"G","46.820":"G","46.830":"G","46.840":"G","46.850":"G","46.860":"G","46.870":"G","46.890":"G","46.900":"G","47.110":"G","47.120":"G","47.210":"G","47.220":"G","47.230":"G","47.240":"G","47.250":"G","47.260":"G","47.270":"G","47.300":"G","47.400":"G","47.510":"G","47.520":"G","47.530":"G","47.540":"G","47.551":"G","47.552":"G","47.553":"G","47.559":"G","47.610":"G","47.620":"G","47.631":"G","47.632":"G","47.640":"G","47.690":"G","47.710":"G","47.720":"G","47.730":"G","47.740":"G","47.750":"G","47.761":"G","47.762":"G","47.770":"G","47.780":"G","47.790":"G","47.810":"G","47.820":"G","47.830":"G","47.910":"G","47.920":"G","49.110":"H","49.120":"H","49.200":"H","49.310":"H","49.320":"H","49.330":"H","49.340":"H","49.390":"H","49.410":"H","49.420":"H","49.500":"H","50.101":"H","50.102":"H","50.109":"H","50.201":"H","50.202":"H","50.203":"H","50.300":"H","50.400":"H","51.100":"H","51.210":"H","51.220":"H","52.100":"H","52.211":"H","52.212":"H","52.219":"H","52.220":"H","52.230":"H","52.240":"H","52.250":"H","52.260":"H","52.311":"H","52.312":"H","52.320":"H","53.100":"H","53.200":"H","53.300":"H","55.100":"I","55.200":"I","55.300":"I","55.400":"I","55.900":"I","56.110":"I","56.120":"I","56.210":"I","56.220":"I","56.300":"I","56.400":"I","58.110":"J","58.120":"J","58.130":"J","58.190":"J","58.210":"J","58.290":"J","59.110":"J","59.120":"J","59.130":"J","59.140":"J","59.200":"J","60.100":"J","60.200":"J","60.310":"J","60.390":"J","61.100":"K","61.200":"K","61.900":"K","62.100":"K","62.200":"K","62.900":"K","63.100":"K","63.910":"K","63.920":"K","64.110":"L","64.190":"L","64.210":"L","64.220":"L","64.311":"L","64.312":"L","64.321":"L","64.322":"L","64.323":"L","64.910":"L","64.920":"L","64.990":"L","65.110":"L","65.120":"L","65.200":"L","65.300":"L","66.110":"L","66.120":"L","66.190":"L","66.210":"L","66.220":"L","66.290":"L","66.300":"L","68.110":"M","68.120":"M","68.200":"M","68.310":"M","68.320":"M","69.100":"N","69.201":"N","69.202":"N","69.203":"N","70.100":"N","70.200":"N","71.110":"N","71.121":"N","71.122":"N","71.123":"N","71.129":"N","71.200":"N","72.100":"N","72.200":"N","73.110":"N","73.120":"N","73.200":"N","73.300":"N","74.110":"N","74.120":"N","74.130":"N","74.140":"N","74.200":"N","74.300":"N","74.910":"N","74.990":"N","75.000":"N","77.110":"O","77.120":"O","77.210":"O","77.220":"O","77.310":"O","77.320":"O","77.330":"O","77.340":"O","77.350":"O","77.390":"O","77.400":"O","77.510":"O","77.520":"O","78.100":"O","78.200":"O","79.110":"O","79.121":"O","79.122":"O","79.901":"O","79.902":"O","80.010":"O","80.090":"O","81.100":"O","81.210":"O","81.220":"O","81.230":"O","81.300":"O","82.100":"O","82.200":"O","82.300":"O","82.400":"O","82.910":"O","82.920":"O","82.990":"O","84.110":"P","84.120":"P","84.130":"P","84.210":"P","84.220":"P","84.230":"P","84.240":"P","84.250":"P","84.300":"P","85.100":"Q","85.201":"Q","85.202":"Q","85.310":"Q","85.320":"Q","85.330":"Q","85.401":"Q","85.402":"Q","85.403":"Q","85.404":"Q","85.510":"Q","85.521":"Q","85.529":"Q","85.531":"Q","85.532":"Q","85.591":"Q","85.592":"Q","85.593":"Q","85.594":"Q","85.595":"Q","85.596":"Q","85.597":"Q","85.610":"Q","85.691":"Q","85.692":"Q","85.699":"Q","86.101":"R","86.102":"R","86.103":"R","86.104":"R","86.210":"R","86.221":"R","86.222":"R","86.230":"R","86.910":"R","86.921":"R","86.922":"R","86.930":"R","86.941":"R","86.942":"R","86.950":"R","86.960":"R","86.970":"R","86.991":"R","86.992":"R","86.993":"R","87.101":"R","87.102":"R","87.103":"R","87.104":"R","87.105":"R","87.106":"R","87.201":"R","87.202":"R","87.300":"R","87.910":"R","87.991":"R","87.992":"R","87.999":"R","88.101":"R","88.102":"R","88.103":"R","88.104":"R","88.105":"R","88.106":"R","88.910":"R","88.991":"R","88.992":"R","88.993":"R","88.994":"R","88.995":"R","88.996":"R","90.111":"S","90.112":"S","90.120":"S","90.130":"S","90.201":"S","90.202":"S","90.209":"S","90.310":"S","90.390":"S","91.111":"S","91.112":"S","91.120":"S","91.211":"S","91.212":"S","91.213":"S","91.220":"S","91.300":"S","91.410":"S","91.420":"S","92.000":"S","93.110":"S","93.120":"S","93.130":"S","93.190":"S","93.210":"S","93.291":"S","93.292":"S","94.110":"T","94.120":"T","94.200":"T","94.910":"T","94.920":"T","94.991":"T","94.992":"T","95.100":"T","95.210":"T","95.220":"T","95.230":"T","95.240":"T","95.250":"T","95.290":"T","95.310":"T","95.320":"T","95.400":"T","96.100":"T","96.210":"T","96.220":"T","96.230":"T","96.300":"T","96.400":"T","96.910":"T","96.990":"T","97.001":"U","97.002":"U","98.100":"U","98.200":"U"}

const VERSION='3.1'
const thresholds=[97,94,91,88,85,82,79,76,73,70,67,64,61,57,53,49,43,37,31,21,0]
const grade=n=>Number.isFinite(n)?'AAA AA+ AA AA- A+ A A- BBB+ BBB BBB- BB+ BB BB- B+ B B- CCC+ CCC CCC- CC C'.split(' ')[thresholds.findIndex(t=>n>=t)]||'C':'NR'
const num=x=>Number.isFinite(x)?x:null
const supportedForms=['AS','ASA','SA']
const daysBetween=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000
const registeredText=(x)=>Array.isArray(x)?x.filter(t=>typeof t==='string').join(' ').replace(/\s+/g,' ').trim():typeof x==='string'?x.replace(/\s+/g,' ').trim():''
function entity(x){
 return {id:x.organisasjonsnummer,name:x.navn,form:x.organisasjonsform?.kode,formName:x.organisasjonsform?.beskrivelse,code:x.naeringskode1?.kode||'',industry:x.naeringskode1?.beskrivelse||'',activities:[x.naeringskode1,x.naeringskode2,x.naeringskode3].filter(a=>a?.kode).map(a=>({code:a.kode,label:a.beskrivelse||'',english:industryTitles[a.kode]||''})),activity:registeredText(x.aktivitet),purpose:registeredText(x.vedtektsfestetFormaal),start:x.stiftelsesdato,registered:x.registreringsdatoEnhetsregisteret,city:x.forretningsadresse?.kommune,website:x.hjemmeside,last:x.sisteInnsendteAarsregnskap,employees:x.antallAnsatte,bankrupt:x.konkurs,closing:x.underAvvikling,forced:x.underTvangsavviklingEllerTvangsopplosning}
}
// The profile describes the registered legal entity, even when group figures are selected.
function companyOverview(co){
 const form={AS:'private limited company',ASA:'public limited company',SA:'co-operative'}[co.form]||'registered entity'
 const facts=[co.start?'established in '+co.start.slice(0,4):null,co.city?'registered in '+co.city:null].filter(Boolean)
 const intro='A Norwegian '+form+(facts.length?' '+facts.join(' and '):'')+'.'
 const activities=co.activities||[]
 const primary=activities.find(a=>a.code===co.code)||activities[0]
 const secondary=activities.filter(a=>a!==primary&&a.code!=='00.000'&&a.english).map(a=>a.english)
 const activity=primary?.english?'Primary registered activity: '+primary.english.replace(/\.$/,'')+'.':co.code&&co.code!=='00.000'&&co.industry?'Primary registered activity (Norwegian): '+co.industry.replace(/\.$/,'')+'.':'Primary industry not classified in the register.'
 const summary=[intro,activity,secondary.length?'Other registered activities: '+secondary.map(x=>x.replace(/\.$/,'')).join('; ')+'.':null].filter(Boolean).join(' ')
 return {summary,activity:co.activity||'',purpose:co.purpose||'',source:'Brønnøysund company register; Statistics Norway SIC 2025 English industry labels.'}
}
const excerpt=(s,max=165)=>s.length<=max?s:s.slice(0,max+1).replace(/\s+\S*$/,'').replace(/[.,;: ]+$/,'')+'…'
function normalize(rows,id){
 if(!Array.isArray(rows))throw Error('Unexpected filing format')
 return rows.filter(x=>x.virksomhet?.organisasjonsnummer===id&&['SELSKAP','KONSERN'].includes(x.regnskapstype)&&x.regnskapsperiode?.tilDato).map(x=>{
 const a=x.eiendeler,b=x.egenkapitalGjeld,r=x.resultatregnskapResultat,d=r?.driftsresultat,t=d?.driftsinntekter
 return {scope:x.regnskapstype,end:x.regnskapsperiode.tilDato,start:x.regnskapsperiode.fraDato,currency:x.valuta,closed:x.avviklingsregnskap,filingId:x.id??null,journal:x.journalnr??null,audit:x.revisjon?.ikkeRevidertAarsregnskap===true||x.revisjon?.fravalgRevisjon===true?'Unaudited / audit waived':x.revisjon?.ikkeRevidertAarsregnskap===false&&x.revisjon?.fravalgRevisjon===false?'Audit not waived (opinion not verified)':'Audit status not supplied',accounting:x.regnkapsprinsipper?.regnskapsregler??null,assets:num(a?.sumEiendeler),equity:num(b?.egenkapital?.sumEgenkapital),liabilities:num(b?.gjeldOversikt?.sumGjeld),current:num(a?.omloepsmidler?.sumOmloepsmidler),due:num(b?.gjeldOversikt?.kortsiktigGjeld?.sumKortsiktigGjeld),longTerm:num(b?.gjeldOversikt?.langsiktigGjeld?.sumLangsiktigGjeld),cash:num(a?.sumBankinnskuddOgKontanter),goodwill:num(a?.goodwill),inventory:num(a?.sumVarer),receivables:num(a?.sumFordringer),sales:num(t?.salgsinntekter),income:num(t?.sumDriftsinntekter),ebit:num(d?.driftsresultat),profit:num(r?.aarsresultat),pretax:num(r?.ordinaertResultatFoerSkattekostnad),cost:num(r?.finansresultat?.finanskostnad?.sumFinanskostnad)}
 }).sort((a,b)=>b.end.localeCompare(a.end)||String(b.journal??'').localeCompare(String(a.journal??''))||Number(b.filingId??0)-Number(a.filingId??0))
}
function sector(code){
 const n=parseInt(code,10)
 if(/^64\.2/.test(code||''))return ['Holding companies',0,0]
 if(n>=64&&n<=66)return ['Financial services',0,0]
 if(n>=10&&n<=33)return ['Manufacturing',10,1.8]
 if(n>=41&&n<=43)return ['Construction',8,1.6]
 if(n===47)return ['Retail',5,1.1]
 if(n===46)return ['Wholesale',6,1.5]
 if(n>=49&&n<=53)return ['Transport',10,1.4]
 if(n===55||n===56)return ['Hospitality',10,1.2]
 if(n>=58&&n<=63)return ['Media & technology',18,1.8]
 if(n===68)return ['Real estate',30,1.4]
 if(n>=69&&n<=75)return ['Professional services',15,1.6]
 if(n===6||n===35)return ['Energy',18,1.5]
 return ['General business',12,1.6]
}
const div=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b>0?a/b:null
const pct=(a,b)=>div(a,b)==null?null:100*a/b
const annual=z=>{const days=daysBetween(z.start,z.end);return days>=350&&days<=380}
const money=(n,c='')=>n==null?'Not reported':`${c} ${Math.abs(n)>=1e9?(n/1e9).toLocaleString('en-GB',{maximumFractionDigits:2})+'bn':Math.abs(n)>=1e6?(n/1e6).toLocaleString('en-GB',{maximumFractionDigits:2})+'m':n.toLocaleString('en-GB',{maximumFractionDigits:0})}`.trim()
const display=(n,d=1)=>n==null?'Not reported':n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d})
// Keep small-company amounts legible without rounding a nonzero amount to zero.
function reportingScale(years){
 const max=Math.max(0,...years.flatMap(y=>['assets','income','sales','liabilities','equity'].map(k=>Math.abs(y[k]??0))))
 return max>=10000000?{divisor:1e6,label:'Millions'}:max>=10000?{divisor:1e3,label:'Thousands'}:{divisor:1,label:'Units'}
}
function scaledValue(n,scale){
 if(n==null)return '—'
 const v=n/scale.divisor,abs=Math.abs(v)
 if(abs>0&&abs<.005)return v>0?'<0.01':'>-0.01'
 return v.toLocaleString('en-GB',{maximumFractionDigits:2})
}
function screen(co,all,scope='SELSKAP',today=new Date(),accountError=''){
 const [industry,marginTarget,currentTarget]=sector(co.code)
 const years=all.filter(x=>x.scope===scope).sort((a,b)=>b.end.localeCompare(a.end)||String(b.journal??'').localeCompare(String(a.journal??''))).filter((x,i,a)=>a.findIndex(y=>y.end===x.end)===i).slice(0,3)
 const x=years[0]||{},year=parseInt(x.end),field=x.income!=null?'income':'sales'
 const comparable=[]
 for(let i=0;i<years.length;i++){
  const y=years[i],last=comparable.at(-1)
  if(!annual(y)||y.currency!==x.currency||parseInt(y.end)!==year-i||last&&Math.abs(daysBetween(y.end,last.start)-1)>7)break
  comparable.push(y)
 }
 const prev=comparable.at(-1),count=comparable.length
 const growth=count>=2&&prev[field]>0&&x[field]>=0&&x[field]!=null?100*((x[field]/prev[field])**(1/(count-1))-1):null
 const stable=count>=2&&comparable.every(y=>y.ebit!=null)?100*comparable.filter(y=>y.ebit>0).length/count:null
 const formed=Date.parse(co.start),age=Number.isFinite(formed)&&x.end?Math.floor(daysBetween(co.start,x.end)/365.2425):null
 const flag=co.bankrupt===true||co.forced===true||co.closing===true||x.closed===true
 const clear=[co.bankrupt,co.forced,co.closing].every(v=>v===false)
 const metrics=[
 ['Equity / assets',30,pct(x.equity,x.assets),45,'%'],
 ['Current ratio',15,div(x.current,x.due),currentTarget,'×'],
 ['Operating margin',15,pct(x.ebit,x[field]),marginTarget,'%'],
 ['Net income / assets',10,pct(x.profit,x.assets),10,'%'],
 ['EBIT / finance costs',10,div(x.ebit,x.cost),5,'×'],
 ['Annual revenue growth',5,growth,10,'%'],
 ['Profitable operating years',5,stable,100,'%'],
 ['Years since formation',5,age!=null&&age>=0?age:null,10,' yr'],
 ['Registry flags',5,flag?0:clear?1:null,1,'']
 ].map(([label,weight,value,target,unit],i)=>{
 const points=!x.end||value==null?null:Math.round(Math.max(0,Math.min(100,i===5?50+5*value:value/target*100)))
 return {label,weight,value,target,unit,points,band:points==null?(!x.end?'NR':i===4&&x.cost===0||i===1&&x.due===0?'N/A':'MD'):grade(points)}
 })
 const coverage=metrics.reduce((s,m)=>s+(m.points==null?0:m.weight),0)
 const quality='Q'+(coverage>=90?5:coverage>=75?4:coverage>=60?3:coverage>=40?2:coverage?1:0)
 const warnings=[]
 if(x.end&&daysBetween(x.end,today)>540)warnings.push('Accounts are more than 18 months old; request interim figures.')
 if(co.form==='SA')warnings.push('Co-operative legal form: member capital and distributions require review.')
 if(!clear&&!flag)warnings.push('The registry did not explicitly clear all legal-status flags.')
 if(x.audit&&x.audit!=='Audit not waived (opinion not verified)')warnings.push(x.audit+'.')
 if(co.last&&year&&Number(co.last)>year)warnings.push('Registry indicates a newer filing year than the usable selected accounts.')
 if(years.length>1&&count<years.length)warnings.push('Trend excludes non-consecutive, mismatched-currency or irregular periods.')
 if(scope==='SELSKAP'&&all.some(y=>y.scope==='KONSERN'))warnings.push('Group accounts are available. Standalone figures may reflect holding-company/intercompany activity; do not assume group support for the legal entity.')
 if(x.end&&x.cost==null)warnings.push('Finance costs are not reported in structured accounts; debt-service capacity remains unverified.')
 if(x.cost===0)warnings.push('Reported finance costs are zero; coverage ratio not applicable.')
 if(x.due===0)warnings.push('Reported current liabilities are zero; current ratio not applicable.')
 if(x.cost<0)warnings.push('Negative finance costs are excluded from coverage calculations.')
 if(!co.code||/^00(?:\.|$)/.test(co.code))warnings.push('Industry code not classified; general-business assumptions used.')
 const holdingHint=/holdings?|holdingvirksomhet/i.test([co.name,co.industry].filter(Boolean).join(' '))
 const holdingReview=scope==='SELSKAP'&&holdingHint&&x.end&&!(x[field]>0)
 if(x.end&&holdingHint&&!holdingReview)warnings.push('Holding-company name or activity: confirm operating business, intercompany exposures and cash-flow access.')
 const result={industry,field,years,comparable,metrics,coverage,quality,grade:'NR',score:null,warnings}
 const stop=reason=>({...result,reason})
 if(industry==='Holding companies')return stop('Outside scope. Holding companies require an investment and group-support assessment.')
 if(!marginTarget||!supportedForms.includes(co.form))return stop('Outside scope. Standard non-financial AS, ASA and SA accounts only.')
 if(flag)return stop('Bankruptcy or winding-up indicator. Refer for individual review.')
 if(!x.end){if(accountError)return stop('No usable accounts retrieved. Import official JSON to assess this company.')
  if(all.length)return stop('No usable accounts for the selected reporting scope.')
  if(!co.last&&co.start&&daysBetween(co.start,today)>=0&&daysBetween(co.start,today)<365)return stop('No standard accounts returned for this relatively new entity; the first annual filing may not yet be due.')
  if(co.last)return stop('Registry lists a filing year but no usable structured accounts were returned; obtain the original filing.')
  return stop('No standard accounts returned. Filing availability is not established; obtain the original statements.')}
 if(!/^[A-Z]{3}$/.test(x.currency||'')||!annual(x)||Date.parse(x.end)>+today||daysBetween(x.end,today)>730)return stop('Missing currency, nonstandard period or accounts over two years old.')
 if(x.assets==null||x.assets<=0||x.equity>x.assets||x.current>x.assets||x.current<0||x.due<0||x.liabilities<0)return stop('Check balance sheet consistency; positive assets are required.')
 if(x.liabilities!=null&&x.equity!=null&&Math.abs(x.assets-x.equity-x.liabilities)>Math.max(1,Math.abs(x.assets)*0.005))return stop('Balance sheet does not reconcile within 0.5%; review the original filing.')
 if(holdingReview)return stop('Potential non-operating holding entity: no positive reported operating revenue in standalone accounts. Review investments, distributions and standalone cash access; use group scope if available.')
 if(coverage<75||x.equity==null||x.liabilities==null||x.current==null||x.due==null||x.ebit==null||!(x[field]>0))return stop('Requires 75% coverage, reconciled equity and liabilities, current assets and liabilities, positive revenue and EBIT data.')
 const denominator=100-metrics.filter(m=>m.band==='N/A').reduce((n,m)=>n+m.weight,0)
 const score=Math.round(metrics.reduce((s,m)=>s+(m.points??0)*m.weight,0)/denominator)
 const cap=x.equity<0?43:x.cost==null||x.cost<0||coverage<85?67:coverage<95?79:100
 const guard=(cap<100?'Grade ceiling '+grade(cap)+' for '+(x.equity<0?'negative equity':x.cost==null||x.cost<0?'unverified finance costs':'limited coverage')+'. ':'')+(denominator>coverage?'Missing measures earn no points. ':'')
 return {...result,score,cap,guard,denominator,grade:grade(Math.min(cap,score)),reason:guard+'Indicative financial screen only.'}
}
// All language is derived from the exact selected filing; no unsupported business claims.
function memorandum(co,v){
 const x=v.years[0]||{},p=v.comparable?.[1],m=v.metrics,c=x.currency||'',strengths=[],risks=[],follow=[],trends=[]
 if(v.grade==='NR')risks.push(v.reason)
 if(!x.end){if(v.industry==='Holding companies')follow.push('Assess investee values, distributions, guarantees, structural subordination, debt and access to cash. Obtain both parent and consolidated statements.');else if(v.industry==='Financial services')follow.push('Use a financial-institution-specific assessment: regulatory capital, funding and liquidity, asset quality and loss provisions.');else follow.push('Obtain the latest complete financial statements, confirm their legal-entity scope, period, currency and reporting framework.');follow.push('Do not infer a low grade or credit limit from absent or unsupported accounts.');return {summary:`Rating withheld: ${v.reason}`,strengths,risks,follow,trends,stress:null}}
 const fin=(i,label)=>m[i]?.value==null?null:`${label}: ${display(m[i].value)}${m[i].unit}.`
 if(x.end){
  if(m[0].value!=null){const t=fin(0,'Equity / assets');(m[0].value>=m[0].target?strengths:risks).push(t+ (m[0].value<0?' Negative net assets.':` Model full-score reference: ${m[0].target}%.`))}
  if(m[1].value!=null){const t=`Current ratio ${display(m[1].value,2)}×.`;(m[1].value>=m[1].target?strengths:risks).push(t+ (m[1].value<1?' Short-term liabilities exceed current assets.':` Working capital ${money(x.current-x.due,c)}; model reference ${m[1].target}×.`))}
  if(x.ebit!=null)(x.ebit>0?strengths:risks).push(`${x.ebit>0?'Positive operating profit':'Non-positive operating result'} of ${money(x.ebit,c)}${m[2].value!=null?` (${display(m[2].value)}% margin; model reference ${m[2].target}%)`:''}.`)
  if(m[2].value!=null&&m[2].value>0&&m[2].value<m[2].target*.8)risks.push(`Operating margin ${display(m[2].value)}% is below the illustrative ${m[2].target}% reference.`)
  if(x.equity>0&&m[0].value<m[0].target)strengths.push(`Positive net assets of ${money(x.equity,c)}, though the equity ratio is below the illustrative reference.`)
  if(m[1].value>1&&m[1].value<m[1].target)strengths.push(`Positive working capital of ${money(x.current-x.due,c)}; this is not proof of cash availability.`)
  if(x.profit!=null&&x.profit<=0)risks.push(`Net result ${money(x.profit,c)}.`)
  if(m[4].value!=null){(m[4].value>=2?strengths:risks).push(`${display(m[4].value)}× operating profit / finance costs; not a debt-service coverage ratio.`)}
  if(p){for(const [k,l] of [[v.field,'Revenue'],['ebit','Operating profit'],['equity','Equity']])if(p[k]!=null&&x[k]!=null)trends.push(`${l}: ${money(p[k],c)} → ${money(x[k],c)}${p[k]>0?` (${display((x[k]/p[k]-1)*100)}% YoY)`:''}.`)}
 }
 if(/holding/i.test(v.reason))follow.push('Obtain investment holdings, dividend history, intercompany balances, guarantees and standalone cash flow; assess structural subordination.')
 if(m[4].value==null)follow.push('Obtain debt schedules and contractual interest, principal and lease payments; no reliable finance-cost coverage.')
 else follow.push('Reconcile finance costs to interest and debt maturities; obtain operating cash flow and scheduled principal payments.')
 if(v.coverage<90)follow.push('Obtain missing financial inputs listed in the scorecard; do not treat absent fields as zero.')
 if(m[1].value==null||m[1].value<1)follow.push('Review receivables ageing, available facilities and supplier payment terms.')
 if(x.audit!=='Audit not waived (opinion not verified)')follow.push('Verify audited statements and any audit qualifications.')
 follow.push('Confirm current payment history, latest interim accounts and requested exposure before setting a credit limit.')
 const stress=x.ebit!=null&&x.cost>0?{base:div(x.ebit,x.cost),downside:div(x.ebit>0?x.ebit*.75:x.ebit-Math.abs(x.ebit)*.25,x.cost)}:null
 const summary=v.grade==='NR'?`Rating withheld: ${v.reason}`:`${co.name} has an indicative ${v.grade} financial-risk grade (${v.quality}, ${v.coverage}% weighted coverage) using ${v.industry.toLowerCase()} scorecard assumptions. ${x.end?'Latest '+(x.scope==='KONSERN'?'consolidated group':'standalone legal-entity')+' filing ends '+x.end+'. ':''}This is a screening opinion, not an agency rating or credit approval.`
 return {summary,strengths,risks,follow,trends,stress}
}

function scoreDrivers(v){
 if(v.grade==='NR')return 'Score withheld. Resolve the filing or eligibility issue before interpreting score contributions.'
 const gaps=v.metrics.filter(m=>m.band!=='N/A'&&(m.points??0)<100)
 .map(m=>({name:m.label+(m.points==null?' (missing)':''),gap:(100-(m.points??0))*m.weight/(v.denominator||v.coverage)}))
 .sort((a,b)=>b.gap-a.gap).slice(0,3)
 return gaps.length?'Largest gaps from a full financial score, before grade caps and sector notches: '+gaps.map(g=>g.name+' (−'+g.gap.toFixed(1)+' pts)').join(', ')+'.':'All scored measures reached their targets.'
}
function sensitivity(x,loss=25,rise=10){
 if(!Number.isFinite(x.ebit)||!(x.cost>0))return 'Unavailable. This test needs operating profit and positive finance costs.'
 const e=x.ebit,c=x.cost,stressed=e-Math.abs(e)*loss/100
 const head=e>c?'Operating profit could fall '+((e-c)*100/e).toFixed(1)+'% before reaching 1× cover at current costs.':e===c?'Operating profit just covers finance costs.':'Operating profit is already below finance costs.'
 return 'EBIT / finance costs moves from '+(e/c).toFixed(2)+'× to '+(stressed/(c*(1+rise/100))).toFixed(2)+'× if EBIT falls by '+loss+'% of its absolute value and costs rise '+rise+'%. '+head+' This test excludes principal payments and leaves the grade unchanged.'
}
function repayment(cash,interest,principal){
 if(![cash,interest,principal].every(Number.isFinite)||interest<0||principal<0||!Number.isFinite(interest+principal))return 'Enter available cash flow, interest and principal in the same units.'
 const due=interest+principal
 if(!due)return 'No scheduled payments entered. DSCR is undefined.'
 const down=cash-.25*Math.abs(cash)
 return 'User scenario · CFADS '+cash+' / (interest '+interest+' + principal '+principal+'). DSCR '+(cash/due).toFixed(2)+'x base, '+(down/due).toFixed(2)+'x after a 25% cash-flow shock. '+(cash<due?'Base payments exceed cash flow.':down<due?'Stress produces a shortfall.':'Both cases cover scheduled payments.')+' No grade impact.'
}
function repaymentScreen(x){
 if(!x.end)return 'No usable annual filing.'
 const cover=div(x.ebit,x.cost),wc=x.current!=null&&x.due!=null?money(x.current-x.due,x.currency):'unknown'
 const base=cover==null?'Finance-cost cover unavailable':('EBIT covers finance costs '+display(cover,2)+'x, falling to '+display(cover-.25*Math.abs(cover),2)+'x under stress')
 return base+'. Working capital '+wc+'. '+(cover!=null&&cover<1?'Operating earnings fall short of finance costs. ':'')+'Cash flow and scheduled principal require separate verification.'
}

// Statistics Norway open data, CC BY 4.0. Industry evidence is aggregate context,
// not a peer distribution, calibrated default probability or lending decision.
const industrySources={
 ratios:'https://www.ssb.no/en/statbank/table/14792/',
 bankruptcies:'https://www.ssb.no/en/statbank/table/14728/',
 market:'https://www.ssb.no/en/statbank/table/14966/',
 survival:'https://www.ssb.no/en/statbank/table/13756/'
}
const industryBands=thresholds.map(t=>grade(t))
function industryAssessment(co,base,data){
 const v={...base,baseGrade:base.grade,baseScore:base.score}
 const x=base.years[0]||{},year=x.end?.slice(0,4)
 const allRatios=data?.ratios?.rows||[],matched=allRatios.find(r=>r.year===year),r=matched||allRatios.filter(r=>!year||r.year<=year).at(-1)||allRatios.at(-1),q=data?.bankruptcies?.rows||[]
 const sectorName=data?.ratios?.label||data?.bankruptcies?.label||data?.section||'Unclassified'
 const metrics=[
 {i:0,label:'Equity / assets',peer:r?.equity,unit:'%',floor:30},
 {i:1,label:'Current ratio',peer:r?.liquidity,unit:'×',floor:1},
 {i:2,label:'EBIT margin',peer:r?.margin,unit:'%',floor:1}
 ].map(m=>({...m,actual:m.i===2&&base.field!=='income'?null:base.metrics[m.i].value,reference:base.metrics[m.i].target}))
 const eligible=base.grade!=='NR'&&['AS','ASA'].includes(co.form)&&x.scope==='SELSKAP'&&x.end?.slice(5)==='12-31'&&matched&&matched.count>=100
 const comparable=metrics.filter(m=>Number.isFinite(m.actual)&&Number.isFinite(m.peer)&&m.peer>0)
 const use=eligible&&comparable.length>=2
 const scoring=base.metrics.map(m=>({...m}))
 if(use){
  for(const m of comparable){
   const ref=Math.max(m.floor,(m.reference+m.peer)/2)
   const points=Math.round(Math.max(0,Math.min(100,m.actual/ref*100)))
   scoring[m.i]={...scoring[m.i],target:ref,points,band:grade(points)}
   m.adjustedReference=ref
  }
  v.score=Math.round(scoring.reduce((s,m)=>s+(m.points??0)*m.weight,0)/base.denominator)
  v.metrics=scoring
  v.grade=grade(Math.min(base.cap??100,v.score))
 }
 const financialGrade=v.grade,financialScore=v.score
 // Compare identical quarters in the same SIC2025 series. No cross-classification
 // splice, no seasonality-blind q/q notch. Counts are not PD or incidence rates.
 const prior=(period)=>String(Number(period.slice(0,4))-1)+period.slice(4)
 const pairs=q.slice(-2).map(row=>({row,previous:q.find(z=>z.period===prior(row.period))}))
 const latest=q.at(-1),quarterEnd=latest&&/^\d{4}K[1-4]$/.test(latest.period)?Date.UTC(Number(latest.period.slice(0,4)),Number(latest.period.at(-1))*3,0):null
 const current=quarterEnd!=null&&Date.now()-quarterEnd>=0&&Date.now()-quarterEnd<=185*86400000
 const comparableCycle=current&&pairs.length===2&&pairs.every(p=>Number.isFinite(p.row.count)&&p.previous&&Number.isFinite(p.previous.count)&&p.previous.count>=20)
 const deteriorating=comparableCycle&&pairs.every(p=>p.row.count>=p.previous.count*1.2)
 let notch=0
 if(use&&deteriorating&&financialGrade!=='NR'){
  const pos=industryBands.indexOf(financialGrade)
  if(pos>=0&&pos<industryBands.length-1){v.grade=industryBands[pos+1];notch=-1}
 }
 // Ensure the original insolvency/negative-equity guardrails cannot be improved.
 if(base.grade==='NR'){v.grade='NR';v.score=null}
 const reasons=[
 use?'Comparable ratio references use 50% original target and 50% SSB sector aggregate, subject to absolute floors (equity 30%, liquidity 1.0x, margin 1%). At least two comparable metrics are required.':'Industry ratios are contextual only; eligible scoring requires annual calendar-year AS/ASA standalone accounts, matching benchmark year, at least 100 sector companies and two comparable metrics.',
 comparableCycle?(deteriorating?'Two latest same-quarter comparisons show at least 20% higher bankruptcies; eligible cases receive at most one downside notch.':'No persistent >=20% same-quarter bankruptcy increase; no cycle notch.'):'Insufficient comparable year-over-year bankruptcy history; no cycle notch.'
 ]
 if(!data?.section)reasons.unshift('No matched SIC2025 industry dataset.')
 if(!r)reasons.unshift('No usable SSB financial ratios for this code.')
 if(r&&year&&year!==r.year)reasons.unshift('Benchmark reporting year differs from the company filing.')
 const result={sector:sectorName,section:data?.section,ratios:r,metrics,market:data?.market,survival:data?.survival,bankruptcies:q,errors:data?.errors||[],fetched:data?.fetched,reasons,use,financialGrade,financialScore,notch,baseGrade:base.grade,finalGrade:v.grade}
 v.industryEvidence=result
 if(v.grade!=='NR')v.reason=base.guard+(use?'Industry-aware financial score: '+financialScore+' / 100; original '+base.score+' / 100. ':'Original financial-risk score retained. ')+(notch?'Industry-cycle downside: one notch. ':'No industry-cycle notch. ')+'Preliminary financial screen only; not calibrated or approved credit.'
 return v
}
function industryLines(e){
 if(!e)return []
 const out=[]
 if(e.ratios){
  out.push(e.sector+' ('+e.ratios.year+', '+display(e.ratios.count,0)+' limited companies): sector aggregates, not medians.')
  out.push(e.metrics.map(m=>m.label+' '+(m.actual==null?'not reported':display(m.actual,2)+m.unit)+' vs '+(m.peer==null?'not reported':display(m.peer,2)+m.unit)).join('; ')+'.')
 }
 if(e.market){const z=e.market;out.push(z.label+' ('+z.year+'): '+display(z.enterprises,0)+' enterprises; turnover '+money(z.turnover==null?null:z.turnover*1e6,'NOK')+'; '+display(z.employed,0)+' employed. Preliminary market data, not a financial peer sample.')}
 if(e.bankruptcies?.length)out.push('Enterprise bankruptcies excluding sole proprietorships: '+e.bankruptcies.slice(-4).map(z=>z.period+' '+display(z.count,0)).join('; ')+'. Counts, not default rates.')
 if(e.survival?.length)out.push('Enterprise birth cohorts (joint standard: '+e.survival[0].label+'): '+e.survival.map(z=>z.age+'-year survival '+display(z.rate,1)+'% ('+z.year+' cohort, n='+display(z.total,0)+')').join('; ')+'. Not a borrower PD.')
 out.push(...e.reasons)
 if(e.errors?.length)out.push('Unavailable datasets: '+e.errors.join(', ')+'.')
 return out
}

// Frozen FY2025 consolidated screens. Positive gaps indicate conservative scores.
const agencyChecks=[
 ['Avinor','985198292',78,'A+','Dec 2026 check','https://om.avinor.no/en/Investor/rating/'],
 ['Aker BP','989795848',70,'BBB','FY2025 report','https://akerbp.com/wp-content/uploads/2026/03/akerbp-annual-report-2025.pdf#page=26'],
 ['Equinor','923609016',79,'AA-','Sep 2026','https://www.equinor.com/investors/debt-and-credit'],
 ['Telenor','982463718',73,'A-','Jun 2026','https://www.telenor.com/investors/debt-financing/credit-ratings/sp-credit-rating-history/'],
 ['Norsk Hydro','914778271',87,'BBB','Investor Day 2026','https://www.hydro.com/globalassets/06-investors/reports-and-presentations/capital-markets-day/investor-day-2026/nhy-investor-day-2026.pdf#page=31']
].map(([name,id,score,rating,date,url])=>({name,id,score,rating,date,url,model:grade(score),gap:industryBands.indexOf(grade(score))-industryBands.indexOf(rating)}))
const avgAbs=values=>values.reduce((sum,n)=>sum+Math.abs(n),0)/values.length
const gaps=agencyChecks.map(a=>a.gap)
const validationText='FY2025 group accounts vs published S&P long-term ratings. Mean absolute gap '+avgAbs(gaps).toFixed(1)+' notches. Positive gaps mean CreditLens rates lower. Equinor includes one notch of state support in its agency rating.'
const trialError=avgAbs(gaps.map((gap,i)=>gap-Math.round(gaps.filter((_,j)=>j!==i).reduce((a,b)=>a+b)/(gaps.length-1))))
const trialText='A common shift fitted on four issuers and tested on the fifth averaged '+trialError.toFixed(1)+' notches of error across five tests. No shift applied. Five large issuers cannot establish accuracy for private companies or default risk.'
function distribution(values,actual){
 const a=values.filter(Number.isFinite).sort((a,b)=>a-b),n=a.length
 const q=p=>{const t=(n-1)*p,i=Math.floor(t);return a[i]+(a[Math.ceil(t)]-a[i])*(t-i)}
 return n<5?{n}:{n,lower:q(.25),median:q(.5),upper:q(.75),rank:Number.isFinite(actual)?Math.round(100*a.reduce((s,z)=>s+(z<actual?1:z===actual?.5:0),0)/n):null}
}
function peerRatios(x){return [pct(x.equity,x.assets),div(x.current,x.due),pct(x.ebit,x.income),pct(x.profit,x.assets),div(x.ebit,x.cost)]}
function peerTable(x,rows){
 return peerRatios(x).map((actual,i)=>{
 const d=distribution(rows.map(r=>r.values[i]),actual)
 const fmt=n=>Number.isFinite(n)?n.toFixed(i===1||i===4?2:1)+(i===1||i===4?'x':'%'):'—'
 return [['Equity / assets','Current ratio','EBIT margin','Net income / assets','EBIT / finance costs'][i],fmt(actual),fmt(d.lower),fmt(d.median),fmt(d.upper),d.rank==null?'—':'P'+d.rank,String(d.n)]
 })
}
const peerHead=['Measure','Subject','P25','Median','P75','Rank','N']
const peerNote='Brønnøysund register sample, not the full sector. Same primary activity, scope and annual period. Prefer same-currency peers with revenue and assets each within 0.25–4x the subject. Below five, use the broader industry sample. Coverage is selective and may be biased. Ratios need five valid peers. Quartiles use linear interpolation. Rank counts half of ties. No grade impact.'

// A portable, client-generated PDF based exclusively on the selected registry report.
// The PDF library is installed with the repository and served from this same Site.
async function creditPdf(lib,co,v,memo,stamp,identityMethod,accountError=''){
 const {PDFDocument,StandardFonts,rgb}=lib,doc=await PDFDocument.create()
 const normal=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold)
 const W=595.28,H=841.89,M=37,content=W-M*2,ink=rgb(.09,.17,.24),muted=rgb(.29,.38,.45),navy=rgb(.06,.17,.25),green=rgb(.0,.40,.34),light=rgb(.94,.96,.97),line=rgb(.82,.87,.90),white=rgb(1,1,1)
 const x=v.years[0]||{},scope=x.scope==='KONSERN'?'Consolidated group':x.scope==='SELSKAP'?'Standalone legal entity':'No usable filing';const c=x.currency||''
 const clean=(value,f=normal)=>Array.from(String(value??'Not reported').replace(/[‐‑‒–—−]/g,'-').replace(/→/g,' to ').replace(/\u00a0/g,' ').replace(/[\r\n\t]/g,' ')).map(ch=>{try{f.encodeText(ch);return ch}catch{const base=ch.normalize('NFKD').replace(/\p{M}/gu,'');try{f.encodeText(base);return base}catch{return '?'}}}).join('')
 const wrap=(value,max,size,f=normal)=>{const words=clean(value,f).split(/\s+/),lines=[];let current='';for(let word of words){if(f.widthOfTextAtSize(word,size)>max){if(current){lines.push(current);current=''}let segment='';for(let ch of word){if(segment&&f.widthOfTextAtSize(segment+ch,size)>max){lines.push(segment);segment=''}segment+=ch}current=segment;continue}const test=current?current+' '+word:word;if(current&&f.widthOfTextAtSize(test,size)>max){lines.push(current);current=word}else current=test}if(current)lines.push(current);return lines.length?lines:['']}
 let page,y
 function txt(s,x,y,size=10,f=normal,color=ink){page.drawText(clean(s,f),{x,y,size,font:f,color})}
 function rect(x,y,w,h,fill=light,stroke=null){page.drawRectangle({x,y,width:w,height:h,color:fill,...(stroke?{borderColor:stroke,borderWidth:.6}:{})})}
 function rule(y){page.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.6,color:line})}
 function newPage(label){page=doc.addPage([W,H]);rect(0,H-52,W,52,navy);rect(0,H-55,W,3,green);txt('CreditLens',M,H-33,19,bold,white);const s='NORWAY  |  '+label.toUpperCase();txt(s,W-M-bold.widthOfTextAtSize(s,9),H-31,9,bold,white);y=H-72}
 function ensure(h){if(y-h<55)newPage('Credit memorandum / continued')}
 function paragraph(s,opts={}){const size=opts.size||10,f=opts.bold?bold:normal,color=opts.color||ink,leading=opts.leading||size*1.35;for(const l of wrap(s,opts.width||content,size,f)){ensure(leading);txt(l,opts.x??M,y-size,size,f,color);y-=leading}y-=opts.gap??5}
 function rowCells(cells,widths,options={}){const h=options.h||15;ensure(h+2);if(options.head||options.shade)rect(M,y-h,content,h,options.head?rgb(.88,.92,.94):light);let start=M;cells.forEach((s,i)=>{const ww=widths[i],f=options.head?bold:normal,size=options.size||9;const ss=clean(s,f),xx=i===0?start+6:start+ww-6-f.widthOfTextAtSize(ss,size);txt(ss,Math.max(start+4,xx),y-h+4,size,f,options.head?navy:ink);start+=ww});y-=h;rule(y)}
 function heading(s){ensure(23);txt(s,M,y-13,12,bold,green);y-=20}
 function bulletList(label,items,fallback){heading(label);for(const q of items.length?items:[fallback]){const lines=wrap(q,content-13,9.5);ensure(lines.length*12+4);txt('•',M,y-9.5,9.5,bold,green);for(const l of lines){txt(l,M+12,y-9.5,9.5);y-=12}y-=2}y-=3}
 function columns(leftTitle,left,rightTitle,right){const gap=17,w=(content-gap)/2;const list=(items,fallback)=>(items.length?items:[fallback]).map(t=>wrap(t,w-13,9.3));const L=list(left,'No specific strength evidenced.'),R=list(right,'No material risk flagged by this limited screen; this is not a clearance.');const ht=21+Math.max(L.reduce((a,b)=>a+b.length*11.7+3,0),R.reduce((a,b)=>a+b.length*11.7+3,0));if(ht>260){bulletList(leftTitle,left,'No specific strength evidenced.');bulletList(rightTitle,right,'No material risk flagged by this limited screen; this is not a clearance.');return}ensure(ht+8);for(const [title,ls,xx] of [[leftTitle,L,M],[rightTitle,R,M+w+gap]]){txt(title,xx,y-12,11.4,bold,green);let yy=y-20;for(const l of ls){txt('•',xx,yy-9.3,9,bold,green);for(const t of l){txt(t,xx+12,yy-9.3,9.3);yy-=11.7}yy-=3}}y-=ht+6}
 function value(s){return s==null?'Not reported':s}
 const fnum=(n,d=1)=>n==null?'—':n.toLocaleString('en-GB',{minimumFractionDigits:0,maximumFractionDigits:d})
 newPage('01 / Credit opinion')
 paragraph(co.name,{size:21,bold:true,leading:24,gap:3})
 paragraph([`Org. no. ${co.id}`,co.formName||co.form,co.city,co.start?'Formed '+co.start.slice(0,4):null,co.employees!=null?fnum(co.employees,0)+' registered employees':null].filter(Boolean).join('  |  '),{size:10,color:muted,gap:2})
 paragraph(`${v.industry}${co.code?' / '+co.code:''}  |  ${identityMethod||'Selected registry entity'}`,{size:9,color:muted,gap:6})
 const overview=companyOverview(co)
 heading('Company overview')
 paragraph(overview.summary,{size:9.5,gap:3})
 if(overview.activity&&!co.activities?.some(a=>a.code===co.code&&a.english))paragraph('Registered activity (Norwegian): '+excerpt(overview.activity),{size:9,color:muted,gap:3})
 paragraph('Source: company register; SSB SIC 2025 industry labels. Profile describes the legal entity.',{size:8,color:muted,gap:6})
 const audit=x.audit||'Not reported',period=x.end?`${x.start||'Unknown'} - ${x.end} (${c||'currency missing'})`:'Period unavailable';
 paragraph(`${scope}  |  ${period}  |  Assessed ${stamp?stamp.slice(0,10):'Unknown'}`,{size:9.5,bold:true,gap:3})
 paragraph(`Filing: ${x.journal?'journal '+x.journal:'reference unavailable'}  |  ${audit}`,{size:9,color:muted,gap:8})
 ensure(66);rect(M,y-61,content,61,navy);const cell=content/3;for(const [i,title,val,sub] of [[0,'INDICATIVE GRADE',v.grade,'Experimental, not agency-rated'],[1,'MODEL SCORE',v.score==null?'NR':v.score+' / 100','Financial score, before cap/notch'],[2,'DATA COVERAGE',`${v.quality} / ${v.coverage}%`,'Available model weight']]){const xx=M+i*cell+11;txt(title,xx,y-13,8.5,bold,white);txt(val,xx,y-36,i===0?25:19,bold,white);txt(sub,xx,y-51,7.8,normal,white)}y-=69
 if(v.industryEvidence)paragraph('Original grade '+v.baseGrade+(v.baseScore!=null?' ('+v.baseScore+'/100)':'')+' | Industry-aware financial grade '+v.industryEvidence.financialGrade+' | Cycle adjustment '+(v.industryEvidence.notch||0)+' notch',{size:8.7,bold:true,gap:3})
 paragraph(v.grade==='NR'?v.reason:'Screening opinion, not credit approval. '+v.reason,{size:9,color:muted,gap:7})
 ensure(53);const cards=[['Operating revenue',money(x[v.field],c)],['Operating profit',money(x.ebit,c)],['Equity',money(x.equity,c)],['Working capital',money(x.current!=null&&x.due!=null?x.current-x.due:null,c)]];const gap=6,w=(content-gap*3)/4;for(const [i,[lab,val]] of cards.entries()){const xx=M+i*(w+gap);rect(xx,y-43,w,43,light,line);txt(lab,xx+7,y-14,8,normal,muted);let size=11;while(bold.widthOfTextAtSize(clean(val,bold),size)>w-13&&size>7.5)size-=.5;txt(val,xx+7,y-30,size,bold)}y-=51
 paragraph(memo.drivers,{size:9.5,gap:6})
 columns('Key strengths',memo.strengths,'Key risks and limitations',[...(accountError?[accountError]:[]),...memo.risks.filter(r=>!x.end||v.grade!=='NR'||r!==v.reason),...v.warnings])
 if(x.end){bulletList('Financial trend',memo.trends,'Comparable prior-year data is unavailable.')
 heading('Illustrative earnings stress');paragraph(memo.scenario,{size:9.5,gap:4})}else paragraph('No usable financial filing: trends and earnings stress cannot be assessed.',{size:9.5,color:muted,gap:6})
 bulletList('Further underwriting',memo.follow,'Review supporting documentation before any lending decision.')
 if(x.end){
 newPage('02 / Financial analysis')
 paragraph(v.scopeLine,{size:9,bold:true,gap:5})
 const scale=reportingScale(v.years)
 paragraph(co.name+'  |  '+scope,{size:14,bold:true,gap:2});paragraph('Historical figures in '+scale.label.toLowerCase()+' of each reported currency. No FX translation. — indicates missing, not zero.',{size:9,color:muted,gap:9})
 const years=v.years||[],columnsCount=years.length||1
 const cols=[M,M+195,...Array.from({length:columnsCount},(_,i)=>M+195+(content-195)*(i+1)/columnsCount)]

 const width=[195,...Array.from({length:columnsCount},()=> (content-195)/columnsCount)]
 rowCells(['Financial statement',...(years.length?years.map(z=>`${z.end?.slice(0,4)||'—'} ${z.currency||''}`):['No filing'])],width,{head:true})
 const fields=[[v.field,'Revenue used for model'],['ebit','Operating profit'],['profit','Net income'],['assets','Total assets'],['equity','Equity'],['liabilities','Total liabilities'],['current','Current assets'],['due','Current liabilities'],['cash','Cash and deposits'],['cost','Finance costs']]
 for(const [i,[key,label]] of fields.entries())rowCells([label,...(years.length?years.map(z=>scaledValue(z[key],scale)):['—'])],width,{shade:i%2===1})
 y-=10;heading('Rating scorecard');paragraph('Targets are research assumptions, with SSB ratio references blended where eligible; not calibrated. MD = missing data; N/A = not applicable; NR = rating withheld.',{size:9,color:muted,gap:5})
 const widths=[183,82,86,57,51,content-459]
 rowCells(['Measure','Actual','Reference','Weight','Points','Band'],widths,{head:true})
 for(const [i,m] of v.metrics.entries()){const actual=m.value==null?m.band:m.unit===''?(m.value?'Clear':'Flagged'):fnum(m.value,2)+m.unit;const target=m.unit===''?'Clear':fnum(m.target,2)+m.unit;rowCells([m.label,actual,target,m.weight+'%',m.points==null?'—':String(m.points),m.band],widths,{shade:i%2===1})}
 y-=10;}else{y-=10}
 if(v.industryEvidence){
 heading('Industry comparison')
 const e=v.industryEvidence
 for(const l of industryLines(e))paragraph(l,{size:8.5,leading:10.2,gap:1.5})
 paragraph('SSB StatBank: 14792 ratios; 14728 bankruptcies; 14966 market; 13756 survival. CC BY 4.0. Retrieved '+(e.fetched||'unavailable')+'.',{size:8.4,color:muted,gap:4})
 }
 if(v.peerStatus||v.scenario){
 newPage('03 / Peer analysis')
 paragraph(co.name,{size:17,bold:true,leading:20})
 paragraph(scope+'  |  '+(v.peerStatus||'Peer analysis unavailable'),{size:10,color:green,gap:12})
 paragraph(v.cashNote,{size:9,gap:4})
 if(v.scenario)paragraph(v.scenario,{size:9,gap:5})
 if(v.peerRows){
 const pw=[135,70,69,69,69,66,content-478]
 rowCells(peerHead,pw,{head:true,h:21})
 v.peerRows.forEach((r,i)=>rowCells(r,pw,{shade:i%2===0,h:20}))
 y-=10
 paragraph(peerNote+' Positive assets and operating income required. N counts valid observations.',{size:9,color:muted})
 if(v.peerIds.length)paragraph('Peer organisation numbers: '+v.peerIds.join(', '),{size:8.5,color:muted})
 }
 y-=12
 heading('Model calibration / independent ratings')
 paragraph(validationText,{size:9.5})
 const aw=[130,60,65,65,55,content-375]
 rowCells(['Issuer','Score','Model','S&P','Gap','Reference'],aw,{head:true,h:19})
 agencyChecks.forEach((a,i)=>rowCells([a.name,a.score,a.model,a.rating,(a.gap>0?'+':'')+a.gap,a.date],aw,{shade:i%2===0,h:19}))
 y-=10
 paragraph(trialText,{size:9.5})
 paragraph('Sources: issuer disclosures and Brønnøysund group filings. See Model calibration on CreditLens for links.',{size:8.5,color:muted})
 }
 heading('Sources and model limitations');paragraph(`Company record: https://data.brreg.no/enhetsregisteret/api/enheter/${co.id}`,{size:8.7,color:muted,gap:2});paragraph(`Accounts: https://data.brreg.no/regnskapsregisteret/regnskap/${co.id}`,{size:8.7,color:muted,gap:4});paragraph('Industry labels: https://dataportal.ssb.no/classifications/6/details',{size:8.7,color:muted,gap:2});paragraph(`Brønnøysundregistrene (NLOD). Prepared ${stamp||'time unavailable'}. Snapshot, live or imported data. Verify the reporting period and source before use. CreditLens ${VERSION} uses reported financial figures and an illustrative, unvalidated scorecard. It does not assess contractual debt service, agency rating, probability of default, payment behaviour or an approved credit limit.`,{size:8.4,color:muted,gap:2})
 for(const [i,p] of doc.getPages().entries()){page=p;rule(43);txt('CreditLens  |  Indicative research, not a lending decision',M,28,8,normal,muted);const s=`${i+1} / ${doc.getPageCount()}`;txt(s,W-M-normal.widthOfTextAtSize(s,8),28,8,normal,muted)}
 doc.setTitle(`CreditLens - ${co.name} - ${scope}`);doc.setSubject('Indicative financial risk report');doc.setCreator(`CreditLens ${VERSION}`);if(stamp&&Number.isFinite(Date.parse(stamp)))doc.setCreationDate(new Date(stamp));return doc.save()
}

const $=id=>document.getElementById(id)
const labels=['Total assets','Total equity','Cash available for debt service','Annual principal + interest','Revenue','Net income','Current assets','Current liabilities']
const categories=['Equity / assets','Debt service coverage','Net margin','Current ratio','Operating history','External review']
const defaults=[25,25,15,15,10,10]
const ids=['company','country','reg','year','currency','notes','age','risk','status','shock']
labels.forEach((s,i)=>$('fields').insertAdjacentHTML('beforeend','<label>'+s+'<input type=number step=any id=f'+i+'><small id=p'+i+'></small></label>'))
categories.forEach((s,i)=>$('weights').insertAdjacentHTML('beforeend','<label>'+s+'<input type=number min=1 max=100 id=w'+i+' value='+defaults[i]+'></label>'))
const number=id=>$(id).value===''?null:Number($(id).value)
let caseOrigin={},report
function assess(f,w,drop){
 const [a,e,c,d,r,n,u,l]=f, risk=number('risk'),age=number('age')
 const ratio=div
 const v=[ratio(e,a),ratio(c==null?null:c*(1-drop/100),d),ratio(n,r),ratio(u,l),age,risk]
 const points=v.map((x,i)=>x==null?null:Math.round(Math.max(0,Math.min(100,x/[.5,2,.15,2,10,100][i]*100))))
 let result={grade:'NR',score:null,values:v,points,coverage:points.filter(x=>x!=null).length}
 const stop=reason=>({...result,reason})
 if(!['NO'].includes($('country').value))return stop('Select Norway.')
 if(!$('verified').checked||!$('company').value.trim())return stop('Confirm the legal entity before rating.')
 if($('status').value==='default')return {...result,grade:'D',reason:'Confirmed default override. Verify documentation.'}
 if(w.some(x=>!Number.isInteger(x)||x<1)||w.reduce((a,b)=>a+b,0)!==100)return stop('Positive integer weights must total 100%.')
 if([a,d,r,u,l,age].some(x=>x<0)||(a!=null&&(e>a||u>a))||drop<0||drop>100||drop==null)return stop('Check financial consistency, operating years and stress percentage.')
 if(!Number.isInteger(number('year'))||number('year')<1900||number('year')>new Date().getFullYear()||!$('currency').value.trim()||!$('status').value)return stop('Complete year, currency and default review.')
 if(points.includes(null))return stop('Complete all six categories. Ratios require positive denominators.')
 const score=Math.round(points.reduce((s,x,i)=>s+x*w[i],0)/100)
 const cap=$('status').value==='distress'?30:e<0||risk===0?60:100
 return {...result,score,grade:grade(Math.min(cap,score)),reason:'Provisional. '+(cap<100?'Rating capped at '+grade(cap)+'. Escalate for review. ':score<70?'Elevated risk. Review repayment capacity. ':'Review supporting documents. ')+'Weakest category: '+categories[points.indexOf(Math.min(...points))]+'.'}
}
function render(){
 const f=labels.map((_,i)=>number('f'+i)),w=categories.map((_,i)=>number('w'+i))
 const base=assess(f,w,0), stressed=assess(f,w,number('shock'))
 $('grade').textContent=base.grade
 $('score').textContent=base.score==null?'':base.score+' / 100 raw'
 $('memo').textContent=base.reason
 $('coverage').textContent=base.coverage+' of 6 categories available'
 $('bars').innerHTML=categories.map((s,i)=>{
 const x=base.values[i], v=x==null?'—':i===0||i===2?(100*x).toFixed(1)+'%':i===4?x+' yr':i===5?x+'/100':x.toFixed(2)+'×'
 return '<div class=row><small>'+s+' · '+w[i]+'%</small><b>'+v+'</b></div><progress max=100 value="'+(base.points[i]??0)+'"></progress>'
 }).join('')
 $('stress').textContent='Stressed rating · '+stressed.grade
 const inputs=Object.fromEntries(ids.map(k=>[k,$(k).value]))
 const data=Object.fromEntries(labels.map((s,i)=>{
 const src=f[i]==null?'Missing':caseOrigin.f?.[i]===f[i]?caseOrigin.label:'Manual'
 $('p'+i).textContent=src==='Missing'?'':src
 return [s,{value:f[i],source:src}]
 }))
 report={version:VERSION,selected,assessment,memorandum:currentMemo,stamp,inputs,verified:$('verified').checked,data,base,stressed,weights:w}
}
document.addEventListener('input',e=>{if(e.target.id==='query'||e.target.id==='scope')return;if(['company','country','reg','year','currency'].includes(e.target.id))$("verified").checked=false;render()})
function load(o={}){

 caseOrigin=o
 ids.forEach(k=>$(k).value=o[k]??(k==='shock'?25:k==='country'?'NO':''))
 $('verified').checked=!!o.demo
 labels.forEach((_,i)=>$('f'+i).value=o.f?.[i]??'')
 $('source').textContent=o.label||'Manual entry'
 if(o.url){let link=document.createElement('a');link.href=o.url;link.textContent=' · View record · '+o.date;link.target='_blank';link.rel='noreferrer';$('source').append(link)}
 $('matches').replaceChildren()
 render()
}
function download(ext,body){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([body],{type:ext==='csv'?'text/csv':ext==='txt'?'text/plain':'application/json'}))
 a.download='creditlens.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('json').onclick=()=>download('json',JSON.stringify(report,null,2))
$('csv').onclick=()=>{
 const rows=[['Field','Value','Source'],['Registry name',selected?.name],['Scope',assessment?.years[0]?.scope],['Preliminary',assessment?.grade],['Coverage',assessment?.quality],...(assessment?.metrics||[]).map(m=>[m.label,m.value,m.band]),...Object.entries(report.inputs),...Object.entries(report.data).map(([k,v])=>[k,v.value,v.source]),['Comprehensive',report.base.grade],['Stress',report.stressed.grade],['Source',caseOrigin.url]]
 download('csv',rows.map(row=>row.map(x=>'"'+(typeof x==='string'&&/^\s*[=+@-]/.test(x)?"'":'')+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n'))
}

let serial=0,selected=null,records=[],assessment=null,stamp='',accountError=''
let currentMemo=null,lastCandidates=[],identityMethod='',industryContext=null
const say=s=>$('msg').textContent=s
const fmt=x=>x==null?'—':x.toLocaleString('en-GB',{maximumFractionDigits:2})
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const searchKey=x=>String(x||'').trim().normalize('NFKC').toUpperCase().replace(/\s+/g,' ')
const domain=x=>{if(typeof x!=='string'||!x.trim())return '';try{return new URL(/^https?:\/\//i.test(x)?x:'https://'+x).hostname.toLowerCase().replace(/^www\./,'')}catch{return ''}}
const registryBase='https://data.brreg.no/'
function draw(){
 const co=selected,scope=$('scope').value
 const v=assessment=industryAssessment(co,screen(co,records,scope,new Date(),accountError),industryContext),x=v.years[0]||{},ie=v.industryEvidence
 compareScopes(co,v,scope,x)
 v.peerTask=loadPeers(co,v,x)
 $('answer').hidden=false
 $('revert').hidden=!imports.has(co.id)
 $('jsonSource').href=registryBase+'regnskapsregisteret/regnskap/'+co.id
 $('subject').textContent=co.name
 $('meta').textContent=[co.id,co.city,co.formName||co.form,co.start?'Formed '+co.start.slice(0,4):null,co.employees!=null?co.employees.toLocaleString('en-GB')+' registered employees':null].filter(Boolean).join(' · ')
 $('sector').textContent=[v.industry,co.code,co.industry,co.website?domain(co.website):null].filter(Boolean).join(' · ')
 $('band').textContent=v.grade
 $('raw').textContent=v.score==null?'—':v.score+' / 100'
 $('quality').textContent=v.quality+' · '+v.coverage+'%'
 $('note').textContent=v.reason
 $('baselineGrade').textContent='Original financial grade '+v.baseGrade+(v.baseScore!=null?' ('+v.baseScore+'/100)':'')+' · Industry-aware financial grade '+ie.financialGrade+' · Cycle adjustment '+(ie.notch||0)+' notch'
 $('industryHeading').textContent='Industry comparison'+(ie.section?' · '+ie.sector:'')
 $('industryDetails').innerHTML=industryLines(ie).map(t=>'<li>'+esc(t)+'</li>').join('')
 $('industryTable').innerHTML=ie.ratios?'<tr><th>Financial ratio</th><th>Company</th><th>Sector aggregate</th><th>Model target used</th></tr>'+ie.metrics.map(m=>'<tr><td>'+esc(m.label)+'</td><td>'+esc(m.actual==null?'Not reported':display(m.actual,2)+m.unit)+'</td><td>'+esc(m.peer==null?'Not reported':display(m.peer,2)+m.unit)+'</td><td>'+esc(display(m.adjustedReference??m.reference,2)+m.unit)+'</td></tr>').join(''):''
 $('industryStamp').textContent=ie.fetched?'Retrieved '+ie.fetched+' · Statistics Norway, CC BY 4.0. Aggregate context, not a peer ranking or PD.':'Industry data unavailable; original grade retained.'
 const memo=currentMemo=memorandum(co,v),overview=companyOverview(co)
 $('companyOverview').textContent=overview.summary
 $('registeredActivity').textContent=overview.activity||'No activity description supplied.'
 $('registeredPurpose').textContent=overview.purpose||'No statutory purpose supplied.'
 $('memoir').textContent=memo.summary
 $('statusBadge').textContent=v.grade==='NR'?'Needs review':'Indicative assessment'
 $('statusBadge').dataset.state=v.grade==='NR'?'review':'ready'
 $('identityMethod').textContent=identityMethod||'Selected entity'
 $('reportScope').textContent=scope==='KONSERN'?'Consolidated group':'Standalone legal entity'
 $('reportPeriod').textContent=x.end?(x.start||'Unknown')+' – '+x.end:'No usable filing'
 $('reportCurrency').textContent=x.currency||'Not reported'
 $('reportAudit').textContent=x.audit||'Not reported'
 $('reportDate').textContent=stamp?new Date(stamp).toLocaleDateString('en-GB'):'—'
 $('reportFiling').textContent=x.journal?('Journal '+x.journal):'Filing reference unavailable'
 $('snapshot').innerHTML=[['Operating revenue',money(x[v.field],x.currency)],['Operating profit',money(x.ebit,x.currency)],['Equity',money(x.equity,x.currency)],['Working capital',money(x.current!=null&&x.due!=null?x.current-x.due:null,x.currency)]].map(([label,val])=>'<div class="metricCard"><small>'+esc(label)+'</small><b>'+esc(val)+'</b></div>').join('')
 const fillList=(id,lines,fallback)=>$(id).innerHTML=(lines.length?lines:[fallback]).map(t=>'<li>'+esc(t)+'</li>').join('')
 fillList('strengths',memo.strengths,'No specific strengths supported by available figures.')
 fillList('risks',[...(accountError?[accountError]:[]),...memo.risks,...v.warnings],'No specific adverse metric flagged by this limited screen; this is not a clearance.')
 fillList('trends',memo.trends,'Comparable prior-year data is not available.')
 fillList('follow',memo.follow,'Review supporting documentation before any lending decision.')
 memo.drivers=scoreDrivers(v)
 $('drivers').textContent=memo.drivers
 function updateStress(){
 const loss=+$('fall').value,rise=+$('rise').value
 $('fallOut').textContent=loss+'%'
 $('riseOut').textContent=rise+'%'
 $('stressSummary').textContent=memo.scenario=sensitivity(x,loss,rise)
 }
 $('fall').oninput=$('rise').oninput=updateStress
 $('fall').parentElement.parentElement.hidden=!memo.stress
 updateStress()
 $('scoreBar').value=v.score??0
 $('coverageBar').value=v.coverage
 $('breakdown').innerHTML='<tr><th>Measure</th><th>Actual</th><th>Target</th><th>Weight</th><th>Points</th><th>Band</th></tr>'+v.metrics.map(m=>'<tr><td>'+m.label+'</td><td>'+(m.value==null?m.band:m.unit===''?(m.value?'Clear':'Flagged'):fmt(m.value)+m.unit)+'</td><td>'+(m.unit===''?'Clear':m.target+m.unit)+'</td><td>'+m.weight+'%</td><td>'+fmt(m.points)+'</td><td>'+m.band+'</td></tr>').join('')
 const scale=reportingScale(v.years)
 $('units').textContent=scale.label+' in each reported currency · '+(v.field==='income'?'Total operating revenue':'Sales revenue')+' used for scoring'
 $('history').innerHTML='<tr><th>Accounts</th>'+v.years.map(y=>'<th>'+esc(y.end)+'<br>'+esc(y.currency||'')+'</th>').join('')+'</tr>'+Object.entries({income:'Operating revenue',sales:'Sales',ebit:'Operating profit',cost:'Finance costs',profit:'Net income',assets:'Total assets',equity:'Equity',liabilities:'Total liabilities',current:'Current assets',due:'Current liabilities',longTerm:'Long-term liabilities',cash:'Cash and deposits',inventory:'Inventory',receivables:'Receivables',goodwill:'Goodwill'}).map(([k,label])=>'<tr><td>'+label+'</td>'+v.years.map(y=>'<td>'+esc(scaledValue(y[k],scale))+'</td>').join('')+'</tr>').join('')
 $('profileRegistry').href=registryBase+'enhetsregisteret/api/enheter/'+co.id
 $('registry').href=registryBase+'enhetsregisteret/api/enheter/'+co.id
 $('filings').href=registryBase+'regnskapsregisteret/regnskap/'+co.id
 $('stamp').textContent=stamp+' · Data source: '+(identityMethod.includes('Live Brønnøysund')?'Live Brønnøysund accounts':sourceLabel(co.id))
 load({company:co.name+(scope==='KONSERN'?' (group)':''),country:'NO',reg:co.id,currency:x.currency,year:x.end?.slice(0,4),age:v.metrics[7].value,label:'Brønnøysund · '+scope,url:$('filings').href,date:stamp,f:{0:x.assets,1:x.equity,4:x[v.field],5:x.profit,6:x.current,7:x.due}})
}
async function choose(co,method='Selected registry candidate'){
 const token=++serial
 identityMethod=method+' · '+sourceLabel(co.id)
 $('matches').replaceChildren()
 $('answer').hidden=true
 $('advanced').open=false
 assessment=null;load()
 say('Reading accounts for '+co.name+'…')
 let rows=[],error='',context=null
 const accountTask=(async()=>{try{if(sector(co.code)[1]&&supportedForms.includes(co.form))rows=await api('accounts/'+co.id)}catch(e){error=e.message}})()
 const industryTask=(async()=>{try{if(/^\d{2}\.\d{3}$/.test(co.code))context=await api('industry/'+co.code)}catch(e){context={errors:['Industry lookup unavailable']}}})()
 await Promise.all([accountTask,industryTask])
 if(token!==serial)return
 if(rows.length&&!imports.has(co.id)&&!db.companies[co.id])identityMethod=method+' · Live Brønnøysund accounts'
 records=rows;selected=co;industryContext=context;stamp=new Date().toISOString()
 accountError=error
 $('scope').options[0].disabled=!rows.some(y=>y.scope==='SELSKAP')&&rows.some(y=>y.scope==='KONSERN')
 $('scope').options[1].disabled=!rows.some(y=>y.scope==='KONSERN')
 $('scope').value=$('scope').options[0].disabled?'KONSERN':'SELSKAP'
 draw()
 say(error?''+error+' · Retry search or open the source below.':co.name+' · '+(rows.length?'Assessment ready':(!sector(co.code)[1]?'Specialized sector: rating withheld':'No standard accounts returned')))
}
$('scope').onchange=draw
function showCandidates(list){$('matches').replaceChildren();for(const c of list){const b=document.createElement('button');b.type='button';b.textContent=[c.name,c.id,c.form,c.city,c.last?'FY '+c.last:'No year listed',c.website?domain(c.website):''].filter(Boolean).join(' · ');b.onclick=()=>choose(c);$('matches').append(b)}}
$('otherEntity').onclick=()=>{if(!lastCandidates.length){$('query').focus();return}showCandidates(lastCandidates);say('Select a different legal entity.');$('matches').scrollIntoView?.({behavior:'smooth'})}
$('scale').textContent=thresholds.map(t=>grade(t)+' ≥ '+t).join(' · ')
function clear(){
 serial++;assessment=null;selected=null;records=[];accountError='';currentMemo=null;industryContext=null;lastCandidates=[];identityMethod='';$('answer').hidden=true;$('matches').replaceChildren();load()
}
$('manual').onclick=()=>{clear();$('advanced').open=true;say('Enter financials below for the separate analyst rating.');$('company').focus()}
$('reset').onclick=()=>{clear();$('query').value='';say('Case cleared.')}
$('retry').onclick=()=>selected?choose(selected,identityMethod.split(" · ")[0]):document.querySelector('form').requestSubmit()
let pdfLibraryPromise
function loadPdfLibrary(){if(globalThis.PDFLib)return Promise.resolve(globalThis.PDFLib);if(!pdfLibraryPromise)pdfLibraryPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./pdf-lib.min.js';script.onload=()=>globalThis.PDFLib?resolve(globalThis.PDFLib):reject(Error('PDF library failed to initialize'));script.onerror=()=>reject(Error('PDF library could not load'));document.head.append(script)}).catch(e=>{pdfLibraryPromise=null;throw e});return pdfLibraryPromise}
$('downloadPdf').onclick=async()=>{if(!assessment||!currentMemo||!selected)return;const data=[selected,assessment,{...currentMemo},stamp,identityMethod,accountError],button=$('downloadPdf');button.disabled=true;button.textContent='Creating PDF…';try{button.textContent='Preparing report…';await data[1].peerTask;const bytes=await creditPdf(await loadPdfLibrary(),...data);const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download='CreditLens-'+data[0].id+'-'+(data[1].years[0]?.end||'review')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);say('Credit report PDF downloaded.')}catch(e){say('PDF export failed. Use Print / save PDF instead. '+e.message)}finally{button.disabled=false;button.textContent='Download credit report (PDF)'}}
$('copyReport').onclick=async()=>{if(!assessment||!currentMemo||!selected)return;const x=assessment.years[0]||{},memo=currentMemo;const body=[`CREDITLENS | ${selected.name}`,`Org. no. ${selected.id} · ${x.scope==='KONSERN'?'Consolidated':'Standalone'} · ${x.end||'No filing'}`,'COMPANY OVERVIEW',companyOverview(selected).summary,...(selected.activity?['Registered activity (Norwegian): '+selected.activity]:[]),...(selected.purpose?['Registered purpose (Norwegian): '+selected.purpose]:[]),companyOverview(selected).source,'FINANCIAL ASSESSMENT',memo.summary,memo.drivers,memo.scenario,identityMethod,assessment.scopeLine,assessment.cashNote,assessment.scenario||'','INDUSTRY COMPARISON',...industryLines(assessment.industryEvidence),assessment.peerStatus||'',...(assessment.peerRows?[peerHead,...assessment.peerRows].map(r=>r.join(' | ')):[]),...(assessment.peerRows?[peerNote,'Peer IDs: '+assessment.peerIds.join(', ')]:[]),...Object.values(industrySources),`Grade ${assessment.grade} · Coverage ${assessment.quality} (${assessment.coverage}%)`,'STRENGTHS',...memo.strengths,'RISKS',...(accountError?[accountError]:[]),...memo.risks,...assessment.warnings,'TRENDS',...memo.trends,'DILIGENCE',...memo.follow,`Source: ${$('filings').href}`].join('\n');try{await navigator.clipboard.writeText(body);say('Credit memorandum copied.')}catch{download('txt',body)}}
document.querySelector('form').onsubmit=async e=>{
 e.preventDefault()
 let q=$('query').value.trim(),website=false,host=''
 if(!q)return
 clear();$('advanced').open=false
 const token=serial
 if(/^\d[\d .-]+$/.test(q))q=q.replace(/[ .-]/g,'')
 if(/^https?:\/\//i.test(q)||/^[^\s/]+\.[a-z]{2,}(\/|$)/i.test(q)){
 try{host=domain(q);if(!host)throw Error('Invalid URL');q=host.split('.')[0].replaceAll('-',' ');website=true}catch{say('Check the website address.');return}
 }
 say('Searching snapshot and registry…')
 try{
 let list=await api('search?q='+encodeURIComponent(q))
 if(!list.length&&!website&&/ (AS|ASA|SA)$/i.test(q))list=await api('search?q='+encodeURIComponent(q.replace(/ (AS|ASA|SA)$/i,'')))
 if(token!==serial)return
 lastCandidates=list
 const exact=list.filter(c=>c.id===q||searchKey(c.name)===searchKey(q))
 const siteMatch=website?list.filter(c=>domain(c.website)===host):[]
 const baseName=c=>searchKey(c.name).replace(/ (AS|ASA|SA)$/,'')
 const baseMatches=list.filter(c=>baseName(c)===searchKey(q))
 if(website&&siteMatch.length===1)return choose(siteMatch[0],'Website match in results; verify legal entity')
 if(!website&&exact.length===1)return choose(exact[0],/^\d{9}$/.test(q)?'Exact organisation-number match':'Exact name in results')
 if(!website&&baseMatches.length===1)return choose(baseMatches[0],'One match in results excluding legal suffix; verify entity')
 say(list.length?(website?'Website hint: select the legal entity. Multiple or no exact registered website matches.':'Select the legal entity to assess.'):'No eligible AS, ASA or SA match. Try a shorter name or the nine-digit organisation number.')
 showCandidates(list)
 }catch(e){if(token===serial)say(e.message+' · Retry or use manual entry.')}
}

function researchTable(head,rows){
 return '<thead><tr>'+head.map(s=>'<th>'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+esc(s)+'</td>').join('')+'</tr>').join('')+'</tbody>'
}
function showCalibration(){
 $('agencyTable').innerHTML=researchTable(['Issuer','Score','Model','S&P','Gap','Reference'],agencyChecks.map(a=>[a.name,a.score,a.model,a.rating,(a.gap>0?'+':'')+a.gap,a.date]))
 $('study').textContent=validationText+' '+trialText
 $('references').innerHTML=agencyChecks.map(a=>'<a target="_blank" rel="noopener" href="'+a.url+'">'+a.name+' rating</a> · <a target="_blank" rel="noopener" href="'+registryBase+'regnskapsregisteret/regnskap/'+a.id+'">Accounts</a>').join(' &nbsp; / &nbsp; ')
}
showCalibration()
async function loadPeers(co,v,x){
 const box=$('peerSection')
 box.hidden=true
 if(v.grade==='NR'||!annual(x)||!industrySections[co.code]||co.code==='00.000')return
 box.hidden=false
 $('peerGrid').innerHTML='';$('peerFiles').innerHTML=''
 $('peerMethod').textContent=peerNote+' Requires positive assets and operating income. N varies by measure.'
 $('peerStatus').textContent=v.peerStatus='Retrieving comparable filings…'
 try{
 const data=await api('peers/'+[co.code,co.id,x.scope,x.end].join('/'))
 if(assessment!==v)return
 const pool=data.rows.filter(r=>r.start===x.start)
 const similar=pool.filter(r=>r.currency===x.currency&&['income','assets'].every(k=>x[k]>0&&r[k]>=x[k]/4&&r[k]<=x[k]*4))
 const rows=similar.length>=5?similar:pool
 v.peerStatus=co.code+' · '+x.end+' · '+rows.length+(similar.length>=5?' size-matched filings':' industry filings ('+similar.length+' size matches)')+(data.failed?' · '+data.failed+' lookups failed':'')+(rows.length<5?' · Too few for percentiles':'')
 v.peerRows=peerTable(x,rows)
 v.peerIds=rows.map(r=>r.id)
 $('peerGrid').innerHTML=researchTable(peerHead,v.peerRows)
 $('peerFiles').innerHTML=rows.length?'<summary>Review peer filings ('+rows.length+')</summary>'+rows.map(r=>'<p><a target="_blank" rel="noopener" href="'+registryBase+'regnskapsregisteret/regnskap/'+r.id+'">'+esc(r.name)+' · '+r.id+'</a></p>').join(''):''
 }catch{v.peerStatus='Peer lookup unavailable. The financial grade is unchanged.'}
 if(assessment===v)$('peerStatus').textContent=v.peerStatus
}
function compareScopes(co,v,scope,x){
 const both=['SELSKAP','KONSERN'].map(s=>s===scope?v:industryAssessment(co,screen(co,records,s,new Date(),accountError),industryContext))
 const [a,b]=both
 const labels=['Standalone','Group']
 const available=both.map(t=>t.years[0]?.end)
 const diff=industryBands.indexOf(a.grade)-industryBands.indexOf(b.grade)
 const note=!available.every(Boolean)?'Only available filings can be compared.':available[0]!==available[1]?'Different financial year ends. Compare with caution.':both.some(t=>t.grade==='NR')?'One or both grades withheld.':diff?'Group screens '+Math.abs(diff)+' notch'+(Math.abs(diff)>1?'es':'')+(diff>0?' higher.':' lower.'):'Same grade in both scopes.'
 v.scopeLine=both.map((t,i)=>labels[i]+' '+(available[i]?t.grade+' ('+available[i]+')':'unavailable')).join(' / ')+'. '+note+' No group support assumed.'
 $('scopeCompare').innerHTML=both.map((t,i)=>'<div class="'+(v===t?'chosen':'')+'"><small>'+labels[i]+(v===t?' · selected':'')+'</small><strong>'+(available[i]?t.grade:'—')+'</strong><small>'+(available[i]||'No filing')+'</small></div>').join('')
 $('scopeExplain').textContent=note+' Check which entity owes the debt. Group support requires evidence of an enforceable guarantee.'
 $('cashNote').textContent=v.cashNote=repaymentScreen(x)
 const fields=['cfads','interestDue','principalDue'].map(id=>$(id))
 const update=()=>{$('cashResult').textContent=v.scenario=repayment(...fields.map(f=>f.valueAsNumber))}
 for(const f of fields){f.value='';f.oninput=update}
 $('cashResult').textContent='Enter all three figures to calculate DSCR. Inputs reset when changing scope or company.'
}

const db=window.CLData, catalog=Object.values(db.companies),imports=new Map()
$('coverage').textContent=catalog.length+' companies with filings · Built '+db.updated.slice(0,10)+' UTC'
function sourceLabel(id){
 return imports.has(id)?'Local JSON · unverified':db.companies[id]?'Snapshot '+db.companies[id].asof:'Outside snapshot'
}
async function api(path){
 const [kind,key,id,scope,end]=path.split('/')
 if(path.startsWith('search?')){
 const q=new URLSearchParams(path.split('?')[1]).get('q'),term=searchKey(q)
 const hits=catalog.map(r=>r.c).filter(c=>c.id===q||searchKey(c.name).includes(term)||domain(c.website).split('.')[0]===q.toLowerCase())
 if(hits.length)return hits
 const url=registryBase+'enhetsregisteret/api/enheter'+(/^\d{9}$/.test(q)?'/'+q:'?size=50&navn='+encodeURIComponent(q))
 const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('No snapshot match. Registry lookup unavailable.')
 const raw=await r.json()
 return (raw._embedded?.enheter|| (raw.organisasjonsnummer?[raw]:[])).map(entity).filter(c=>supportedForms.includes(c.form)&&/^\d{9}$/.test(c.id))
 }
 if(kind==='accounts'){
 const rows=imports.get(key)||db.companies[key]?.rows
 if(rows)return rows
 if(!/^\d{9}$/.test(key))throw Error('Invalid organisation number.')
 try{
 const res=await fetch(registryBase+'regnskapsregisteret/regnskap/'+key,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 return checkedAccounts(await res.json(),key)
 }catch{throw Error('Could not load usable registry accounts. Import the official JSON below.')}

 }
 if(kind==='industry')return db.sectors[key]||{errors:['Sector unavailable']}
 if(kind==='peers'){
 const rows=[]
 for(const {c,rows:files} of catalog){
 if(c.id===id||c.code!==key)continue
 const x=files.find(f=>f.end===end&&f.scope===scope)
 if(x&&annual(x)&&!x.closed&&x.assets>0&&x.income>0)rows.push({id:c.id,name:c.name,start:x.start,currency:x.currency,assets:x.assets,income:x.income,values:peerRatios(x)})
 }
 return {rows,failed:0}
 }
 throw Error('Unsupported request')
}
function checkedAccounts(raw,id){
 if(!Array.isArray(raw)||raw.some(r=>r.virksomhet?.organisasjonsnummer!==id))throw Error('Organisation number mismatch.');const rows=normalize(raw,id)
 if(!rows.length||rows.some(r=>!/^\d{4}-\d{2}-\d{2}$/.test(r.end)||!/^\d{4}-\d{2}-\d{2}$/.test(r.start)||!/^[A-Z]{3}$/.test(r.currency)))throw Error('No valid filings for this organisation number.')
 return rows
}
$('importFile').onchange=async e=>{
 const co=selected,file=e.target.files[0]
 if(!co||!file)return
 e.target.value=''
 try{
 if(file.size>5000000)throw Error('Maximum file size is 5 MB.')
 const raw=JSON.parse(await file.text());const rows=checkedAccounts(raw,co.id)
 if(co!==selected)return
 imports.set(co.id,rows)
 await choose(co,'User-supplied JSON · unverified')
 }catch(err){say('Import failed. '+err.message)}
}
$('revert').onclick=()=>{if(selected){imports.delete(selected.id);choose(selected,'Registry record')}}
for(const b of document.querySelectorAll('[data-example]'))b.onclick=()=>{$('query').value=b.dataset.example;document.querySelector('form').requestSubmit()}
$('browse').onclick=()=>{clear();lastCandidates=catalog.map(r=>r.c).sort((a,b)=>a.name.localeCompare(b.name));showCandidates(lastCandidates);say('Select a company from the snapshot.')}

load()