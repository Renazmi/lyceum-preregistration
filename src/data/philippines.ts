/**
 * Location options for the pre-registration form.
 *
 * All 82 Philippine provinces and the 17 NCR districts are listed. City/municipality
 * and barangay entries are a demonstration subset of the official PSGC, not an
 * authoritative list — this prototype has no backend dataset behind it.
 */

export type CityOption = { name: string; barangays: string[] }
export type ProvinceOption = { name: string; cities: CityOption[] }

type RawProvince = [string, [string, string[]][]]

const rawProvinces: RawProvince[] = [
  ['Abra', [['Bangued', ['Agtangao', 'Calaba', 'Consiliman', 'Poblacion']], ['Bucay', ['Bangbangcag', 'Bugbog', 'Poblacion']], ['Tayum', ['Bumagcat', 'Deet', 'Poblacion']]]],
  ['Agusan del Norte', [['Butuan City', ['Ampayon', 'Bancasi', 'Doongan', 'Libertad', 'Obrero']], ['Cabadbaran City', ['Antonio Luna', 'Comagascas', 'Poblacion', 'Sanghan']], ['Buenavista', ['Abilan', 'Agong-ong', 'Poblacion']]]],
  ['Agusan del Sur', [['Prosperidad', ['Awa', 'Bahbah', 'Poblacion', 'San Jose']], ['Bayugan City', ['Calaitan', 'Marcelina', 'Poblacion', 'Taglatawan']], ['Bunawan', ['Bunawan Brook', 'Libertad', 'Poblacion']]]],
  ['Aklan', [['Kalibo', ['Andagao', 'Estancia', 'Poblacion', 'Tinigaw']], ['Malay', ['Argao', 'Balabag', 'Manoc-Manoc', 'Poblacion']], ['Ibajay', ['Agbago', 'Colong-Colong', 'Poblacion']]]],
  ['Albay', [['Legazpi City', ['Bigaa', 'Bitano', 'Dita', 'Oro Site', 'Poblacion']], ['Tabaco City', ['Bonot', 'Cormidal', 'Poblacion', 'San Roque']], ['Daraga', ['Bañadero', 'Bagumbayan', 'Poblacion', 'Tagas']]]],
  ['Antique', [['San Jose de Buenavista', ['Funda', 'Poblacion', 'San Pedro']], ['Sibalom', ['Bari', 'Poblacion', 'Villar']], ['Culasi', ['Bacalan', 'Malalison', 'Poblacion']]]],
  ['Apayao', [['Kabugao', ['Buluan', 'Naddi', 'Poblacion']], ['Luna', ['Marag', 'Poblacion', 'San Isidro']], ['Conner', ['Caglayan', 'Malama', 'Poblacion']]]],
  ['Aurora', [['Baler', ['Buhangin', 'Calabuanan', 'Poblacion', 'Reserva']], ['Casiguran', ['Calabgan', 'Cozo', 'Poblacion']], ['Dingalan', ['Aplaya', 'Caragsacan', 'Poblacion']]]],
  ['Basilan', [['Isabela City', ['Aguada', 'Lanote', 'Poblacion', 'Sunrise']], ['Lamitan City', ['Bohe Lebbeng', 'Poblacion', 'Sabong']], ['Tipo-Tipo', ['Bohe Palu', 'Poblacion', 'Sungkayut']]]],
  ['Bataan', [['Balanga City', ['Cataning', 'Cupang', 'Poblacion', 'Talisay']], ['Dinalupihan', ['Aquino', 'Poblacion', 'San Ramon']], ['Mariveles', ['Alas-asin', 'Camaya', 'Poblacion', 'Sisiman']]]],
  ['Batanes', [['Basco', ['Chanarian', 'Kayhuvokan', 'Kayvaluganan']], ['Itbayat', ['Kaychanarianan', 'Raele', 'Santa Lucia']], ['Ivana', ['Radiwan', 'Songsong', 'Tuhel']]]],
  ['Batangas', [['Batangas City', ['Alangilan', 'Bolbok', 'Kumintang Ibaba', 'Poblacion', 'Sta. Rita']], ['Lipa City', ['Balintawak', 'Marawoy', 'Poblacion', 'Sabang']], ['Tanauan City', ['Altura', 'Poblacion', 'Trapiche']]]],
  ['Benguet', [['Baguio City', ['Asin Road', 'Bakakeng', 'Loakan', 'Pacdal', 'Session Road']], ['La Trinidad', ['Balili', 'Betag', 'Poblacion', 'Puguis']], ['Itogon', ['Ampucao', 'Loacan', 'Poblacion', 'Tuding']]]],
  ['Biliran', [['Naval', ['Agpangi', 'Caraycaray', 'Poblacion', 'San Pablo']], ['Caibiran', ['Binongtoan', 'Poblacion', 'Union']], ['Culaba', ['Looc', 'Poblacion', 'Sto. Niño']]]],
  ['Bohol', [['Tagbilaran City', ['Bool', 'Cogon', 'Poblacion', 'Taloto']], ['Talibon', ['Bagacay', 'Poblacion', 'San Jose']], ['Ubay', ['Poblacion', 'Trinidad', 'Union']]]],
  ['Bukidnon', [['Malaybalay City', ['Aglayan', 'Casisang', 'Poblacion', 'Sumpong']], ['Valencia City', ['Bagontaas', 'Poblacion', 'Puntian']], ['Maramag', ['Base Camp', 'Poblacion', 'San Miguel']]]],
  ['Bulacan', [['Malolos City', ['Atlag', 'Barasoain', 'Poblacion', 'San Juan']], ['San Jose del Monte City', ['Assumption', 'Poblacion', 'Tungkong Mangga']], ['Meycauayan City', ['Banga', 'Poblacion', 'Ubihan']]]],
  ['Cagayan', [['Tuguegarao City', ['Atulayan', 'Caggay', 'Poblacion', 'Ugac']], ['Aparri', ['Macanaya', 'Poblacion', 'Toran']], ['Lal-lo', ['Cabayabasan', 'Poblacion', 'San Jose']]]],
  ['Camarines Norte', [['Daet', ['Alawihao', 'Barangay I Poblacion', 'Cobangbang']], ['Labo', ['Daguit', 'Poblacion', 'Tulay na Lupa']], ['Jose Panganiban', ['Larap', 'Poblacion', 'San Isidro']]]],
  ['Camarines Sur', [['Naga City', ['Concepcion Pequeña', 'Igualdad', 'Poblacion', 'Tabuco']], ['Pili', ['Cadlan', 'Poblacion', 'San Jose']], ['Libmanan', ['Poblacion', 'Potot', 'San Isidro']]]],
  ['Camiguin', [['Mambajao', ['Anito', 'Poblacion', 'Yumbing']], ['Mahinog', ['Poblacion', 'San Isidro', 'Tupsan']], ['Guinsiliban', ['Butay', 'Cantaan', 'Poblacion']]]],
  ['Capiz', [['Roxas City', ['Bolo', 'Dinginan', 'Poblacion', 'Tiza']], ['Pontevedra', ['Agbanog', 'Poblacion', 'San Antonio']], ['Panay', ['Bungsuan', 'Navitas', 'Poblacion']]]],
  ['Catanduanes', [['Virac', ['Calatagan', 'Poblacion', 'San Isidro']], ['Bato', ['Balite', 'Poblacion', 'San Roque']], ['San Andres', ['Bon-ot', 'Mayngaway', 'Poblacion']]]],
  ['Cavite', [['Trece Martires City', ['Cabezas', 'Poblacion', 'San Agustin']], ['Bacoor City', ['Molino', 'Poblacion', 'Talaba']], ['Dasmariñas City', ['Burol', 'Poblacion', 'Zone IV']]]],
  ['Cebu', [['Cebu City', ['Banilad', 'Lahug', 'Poblacion', 'Talamban']], ['Lapu-Lapu City', ['Basak', 'Maribago', 'Poblacion']], ['Mandaue City', ['Bakilid', 'Poblacion', 'Tipolo']]]],
  ['Cotabato', [['Kidapawan City', ['Amas', 'Poblacion', 'Sudapin']], ['Midsayap', ['Poblacion', 'Salunayan', 'Villarica']], ['Matalam', ['Kilada', 'New Pandan', 'Poblacion']]]],
  ['Davao de Oro', [['Nabunturan', ['Anislagan', 'Magsaysay', 'Poblacion']], ['Monkayo', ['Baylo', 'Poblacion', 'Salvacion']], ['Maragusan', ['Bagong Silang', 'New Albay', 'Poblacion']]]],
  ['Davao del Norte', [['Tagum City', ['Apokon', 'Magugpo', 'Poblacion', 'Visayan Village']], ['Panabo City', ['Cagangohan', 'Poblacion', 'San Francisco']], ['Island Garden City of Samal', ['Babak', 'Peñaplata', 'Poblacion']]]],
  ['Davao del Sur', [['Digos City', ['Aplaya', 'Poblacion', 'Zone III']], ['Bansalan', ['Poblacion', 'Rizal', 'Sinawilan']], ['Sta. Cruz', ['Poblacion', 'Tuban', 'Zone I']]]],
  ['Davao Occidental', [['Malita', ['Bito', 'Fishing Village', 'Poblacion']], ['Sta. Maria', ['Basiawan', 'Kidadan', 'Poblacion']], ['Don Marcelino', ['Calian', 'Kiagot', 'Poblacion']]]],
  ['Davao Oriental', [['Mati City', ['Central', 'Dahican', 'Poblacion']], ['Baganga', ['Ban-ao', 'Lambajon', 'Poblacion']], ['Lupon', ['Marayag', 'Poblacion', 'Tagalag']]]],
  ['Dinagat Islands', [['San Jose', ['Matingbe', 'Poblacion', 'Sta. Cruz']], ['Basilisa', ['Poblacion', 'Rizal', 'Sto. Niño']], ['Libjo', ['Arellano', 'Plaridel', 'Poblacion']]]],
  ['Eastern Samar', [['Borongan City', ['Balud', 'Poblacion', 'Songco']], ['Guiuan', ['Baras', 'Poblacion', 'Sulangan']], ['Dolores', ['Cabago-an', 'Poblacion', 'San Isidro']]]],
  ['Guimaras', [['Jordan', ['Hoskyn', 'Poblacion', 'San Miguel']], ['Nueva Valencia', ['La Paz', 'Poblacion', 'Sto. Niño']], ['Buenavista', ['Poblacion', 'Supang', 'Tanag']]]],
  ['Ifugao', [['Lagawe', ['Caba', 'Poblacion', 'Tungngod']], ['Banaue', ['Kinakin', 'Poblacion', 'Viewpoint']], ['Kiangan', ['Julongan', 'Nagacadan', 'Poblacion']]]],
  ['Ilocos Norte', [['Laoag City', ['Buttong', 'Gabu', 'Poblacion', 'San Andres']], ['Batac City', ['Barangay 1', 'Poblacion', 'San Pedro']], ['Paoay', ['Dolores', 'Poblacion', 'San Juan']]]],
  ['Ilocos Sur', [['Vigan City', ['Barangay I Poblacion', 'Pantay Daya', 'San Jose']], ['Candon City', ['Poblacion', 'San Jose', 'Tablac']], ['Sta. Maria', ['Nalasin', 'Poblacion', 'Turod']]]],
  ['Iloilo', [['Iloilo City', ['Jaro', 'La Paz', 'Mandurriao', 'Poblacion', 'San Jose']], ['Passi City', ['Poblacion', 'Sablogon', 'Sto. Tomas']], ['Oton', ['Cagbang', 'Poblacion', 'San Antonio']]]],
  ['Isabela', [['Ilagan City', ['Baculod', 'Poblacion', 'San Antonio']], ['Santiago City', ['Poblacion', 'Rizal', 'San Andres']], ['Cauayan City', ['Poblacion', 'San Fermin', 'Tagaran']]]],
  ['Kalinga', [['Tabuk City', ['Bulanao', 'Dagupan', 'Poblacion']], ['Balbalan', ['Pantikian', 'Poblacion', 'Taloctoc']], ['Pinukpuk', ['Camalog', 'Mapaco', 'Poblacion']]]],
  ['La Union', [['San Fernando City', ['Catbangen', 'Poblacion', 'Sevilla']], ['Bauang', ['Payocpoc', 'Poblacion', 'Santiago']], ['Agoo', ['Poblacion', 'San Manuel', 'Sta. Rita']]]],
  ['Laguna', [['Calamba City', ['Barandal', 'Poblacion', 'Real']], ['Sta. Rosa City', ['Balibago', 'Poblacion', 'Tagapo']], ['Los Baños', ['Batong Malake', 'Poblacion', 'Timugan']]]],
  ['Lanao del Norte', [['Iligan City', ['Hinaplanon', 'Poblacion', 'Tubod']], ['Tubod', ['Barakanas', 'Pigcarangan', 'Poblacion']], ['Kapatagan', ['Poblacion', 'San Isidro', 'Tangueguiron']]]],
  ['Lanao del Sur', [['Marawi City', ['Bacolod Chico', 'Poblacion', 'Saduc']], ['Malabang', ['Bansayan', 'China Town', 'Poblacion']], ['Wao', ['Kareg', 'Poblacion', 'Serran']]]],
  ['Leyte', [['Tacloban City', ['Abucay', 'Poblacion', 'Sagkahan', 'San Jose']], ['Ormoc City', ['Poblacion', 'San Pablo', 'Valencia']], ['Palo', ['Poblacion', 'San Joaquin', 'Sta. Cruz']]]],
  ['Maguindanao del Norte', [['Datu Odin Sinsuat', ['Dalican', 'Poblacion', 'Semba']], ['Sultan Kudarat', ['Poblacion', 'Salimbao', 'Tamontaka']], ['Kabuntalan', ['Gambar', 'Poblacion', 'Tumbao']]]],
  ['Maguindanao del Sur', [['Buluan', ['Digal', 'Pandag', 'Poblacion']], ['Sultan sa Barongis', ['Angsang', 'Malatimon', 'Poblacion']], ['Shariff Aguak', ['Bagoinged', 'Poblacion', 'Satan']]]],
  ['Marinduque', [['Boac', ['Bangbangalon', 'Poblacion', 'San Miguel']], ['Sta. Cruz', ['Bagacay', 'Masalukot', 'Poblacion']], ['Gasan', ['Bognuyan', 'Dos', 'Poblacion']]]],
  ['Masbate', [['Masbate City', ['Bapor', 'Poblacion', 'Tugbo']], ['Cawayan', ['Looc', 'Naro', 'Poblacion']], ['Aroroy', ['Badiang', 'Poblacion', 'Puro']]]],
  ['Metro Manila (NCR)', [['Manila', ['Binondo', 'Ermita', 'Intramuros', 'Malate', 'Sampaloc', 'San Miguel', 'Sta. Cruz', 'Tondo']], ['Quezon City', ['Batasan Hills', 'Cubao', 'Diliman', 'Fairview', 'Novaliches', 'Payatas']], ['Caloocan City', ['Bagong Barrio', 'Grace Park', 'Monumento', 'Sangandaan']], ['Las Piñas City', ['Almanza', 'BF International', 'Pamplona', 'Talon']], ['Makati City', ['Bangkal', 'Bel-Air', 'Poblacion', 'San Lorenzo']], ['Malabon City', ['Acacia', 'Longos', 'Potrero', 'Tañong']], ['Mandaluyong City', ['Addition Hills', 'Barangka', 'Plainview', 'Wack-Wack']], ['Marikina City', ['Barangka', 'Concepcion', 'Parang', 'Sta. Elena']], ['Muntinlupa City', ['Alabang', 'Cupang', 'Putatan', 'Tunasan']], ['Navotas City', ['Bagumbayan', 'Navotas East', 'San Jose', 'Tangos']], ['Parañaque City', ['BF Homes', 'Don Bosco', 'Moonwalk', 'San Antonio']], ['Pasay City', ['Baclaran', 'Malibay', 'Poblacion', 'San Isidro']], ['Pasig City', ['Kapitolyo', 'Manggahan', 'Poblacion', 'Rosario']], ['Pateros', ['Aguho', 'Poblacion', 'Sta. Ana']], ['San Juan City', ['Addition Hills', 'Greenhills', 'Poblacion', 'Salapan']], ['Taguig City', ['Bagumbayan', 'Fort Bonifacio', 'Poblacion', 'Signal Village']], ['Valenzuela City', ['Bagbaguin', 'Karuhatan', 'Marulas', 'Ugong']]]],
  ['Misamis Occidental', [['Oroquieta City', ['Canubay', 'Dolipos', 'Poblacion']], ['Ozamiz City', ['Aguada', 'Poblacion', 'Tinago']], ['Tangub City', ['Caniangan', 'Poblacion', 'Sta. Maria']]]],
  ['Misamis Oriental', [['Cagayan de Oro City', ['Carmen', 'Lapasan', 'Poblacion', 'Puerto']], ['Gingoog City', ['Lunao', 'Poblacion', 'San Miguel']], ['El Salvador City', ['Poblacion', 'Sambulawan', 'Taytay']]]],
  ['Mountain Province', [['Bontoc', ['Caluttit', 'Poblacion', 'Samoki']], ['Sagada', ['Bangaan', 'Poblacion', 'Tetepan']], ['Besao', ['Kin-iway', 'Payeo', 'Poblacion']]]],
  ['Negros Occidental', [['Bacolod City', ['Mandalagan', 'Poblacion', 'Singcang', 'Taculing']], ['Silay City', ['Guinhalaran', 'Mambulac', 'Poblacion']], ['Kabankalan City', ['Hilamonan', 'Poblacion', 'Tabugon']]]],
  ['Negros Oriental', [['Dumaguete City', ['Bagacay', 'Poblacion', 'Taclobo']], ['Bais City', ['Okiot', 'Poblacion', 'Tangculogan']], ['Bayawan City', ['Poblacion', 'Ubos', 'Villareal']]]],
  ['Northern Samar', [['Catarman', ['Dalakit', 'Poblacion', 'UEP Zone']], ['Laoang', ['Gibabaungan', 'Poblacion', 'Yapas']], ['Allen', ['Kinabranan', 'Poblacion', 'San Isidro']]]],
  ['Nueva Ecija', [['Palayan City', ['Atate', 'Poblacion', 'Sapang Buho']], ['Cabanatuan City', ['Poblacion', 'San Josef', 'Sta. Arcadia']], ['Gapan City', ['Bayanihan', 'Poblacion', 'San Roque']]]],
  ['Nueva Vizcaya', [['Bayombong', ['Casat', 'Don Tomas Maddela', 'Poblacion']], ['Solano', ['Poblacion', 'Quirino', 'Roxas']], ['Bambang', ['Buag', 'Magsaysay', 'Poblacion']]]],
  ['Occidental Mindoro', [['Mamburao', ['Poblacion', 'Talabaan', 'Tuguil']], ['Sablayan', ['Buenavista', 'Poblacion', 'San Agustin']], ['San Jose', ['Bagong Sikat', 'Labangan', 'Poblacion']]]],
  ['Oriental Mindoro', [['Calapan City', ['Poblacion', 'San Isidro', 'Sto. Niño']], ['Pinamalayan', ['Marfrancisco', 'Poblacion', 'Sta. Rita']], ['Roxas', ['Cantil', 'Dangay', 'Poblacion']]]],
  ['Palawan', [['Puerto Princesa City', ['Bancao-Bancao', 'Poblacion', 'San Miguel', 'Sta. Monica']], ['Coron', ['Guadalupe', 'Poblacion', 'Tagumpay']], ["Brooke's Point", ['Mambalot', 'Poblacion', 'Tubtub']]]],
  ['Pampanga', [['San Fernando City', ['Dolores', 'Poblacion', 'Sto. Niño']], ['Angeles City', ['Balibago', 'Poblacion', 'Pulung Maragul']], ['Mabalacat City', ['Dau', 'Mabiga', 'Poblacion']]]],
  ['Pangasinan', [['Dagupan City', ['Bonuan', 'Poblacion', 'Tapuac']], ['San Carlos City', ['Ilang', 'Payar', 'Poblacion']], ['Urdaneta City', ['Nancamaliran', 'Poblacion', 'San Vicente']]]],
  ['Quezon', [['Lucena City', ['Gulang-Gulang', 'Ibabang Dupay', 'Poblacion']], ['Tayabas City', ['Lalo', 'Mateuna', 'Poblacion']], ['Candelaria', ['Bukal', 'Malabanban Norte', 'Poblacion']]]],
  ['Quirino', [['Cabarroguis', ['Poblacion', 'San Marcos', 'Tucod']], ['Diffun', ['Andres Bonifacio', 'Poblacion', 'Rizal']], ['Maddela', ['Mangandingay', 'Poblacion', 'San Pedro']]]],
  ['Rizal', [['Antipolo City', ['Dela Paz', 'Poblacion', 'San Jose']], ['Cainta', ['Poblacion', 'San Juan', 'Santo Domingo']], ['Taytay', ['Poblacion', 'San Juan', 'Sta. Ana']]]],
  ['Romblon', [['Romblon', ['Agnipa', 'Cobrador', 'Poblacion']], ['Odiongan', ['Poblacion', 'Poctoy', 'Tabing Dagat']], ['San Jose', ['Cambalo', 'Lanas', 'Poblacion']]]],
  ['Samar', [['Catbalogan City', ['Poblacion', 'San Roque', 'Ubanon']], ['Calbayog City', ['Obrero', 'Poblacion', 'San Policarpo']], ['Basey', ['Mercado', 'Poblacion', 'San Antonio']]]],
  ['Sarangani', [['Alabel', ['Magsaysay', 'Poblacion', 'Tokawal']], ['Malapatan', ['Kinangan', 'Poblacion', 'Sapu']], ['Glan', ['Batotuling', 'Kapatan', 'Poblacion']]]],
  ['Siquijor', [['Siquijor', ['Caipilan', 'Pangi', 'Poblacion']], ['Larena', ['Nonoc', 'Poblacion', 'Ticala']], ['Maria', ['Bogo', 'Cang-alwang', 'Poblacion']]]],
  ['Sorsogon', [['Sorsogon City', ['Bibincahan', 'Poblacion', 'Sirangan']], ['Bulan', ['Aquino', 'Poblacion', 'San Francisco']], ['Gubat', ['Buenavista', 'Poblacion', 'Sta. Cruz']]]],
  ['South Cotabato', [['Koronadal City', ['Poblacion', 'Sta. Cruz', 'Zone III']], ['General Santos City', ['Bula', 'Poblacion', 'San Isidro']], ['Surallah', ['Buenavista', 'Poblacion', 'Upper Sepaka']]]],
  ['Southern Leyte', [['Maasin City', ['Poblacion', 'San Rafael', 'Tunga-tunga']], ['Sogod', ['Poblacion', 'Rizal', 'San Roque']], ['Bontoc', ['Poblacion', 'San Ramon', 'Sto. Niño']]]],
  ['Sultan Kudarat', [['Isulan', ['Kalawag', 'Lagandang', 'Poblacion']], ['Tacurong City', ['Baras', 'Poblacion', 'San Pablo']], ['Lebak', ['Poblacion', 'Salaman', 'Tibpuan']]]],
  ['Sulu', [['Jolo', ['Poblacion', 'San Raymundo', 'Walled City']], ['Maimbung', ['Bilaan', 'Luuk Datan', 'Poblacion']], ['Patikul', ['Danag', 'Kasalamatan', 'Poblacion']]]],
  ['Surigao del Norte', [['Surigao City', ['Poblacion', 'San Juan', 'Taft']], ['Dapa', ['Cabawa', 'Poblacion', 'Union']], ['Del Carmen', ['Caub', 'Cawhagan', 'Poblacion']]]],
  ['Surigao del Sur', [['Tandag City', ['Bongtud', 'Poblacion', 'Telaje']], ['Bislig City', ['Cumawas', 'Poblacion', 'Tabon']], ['Cantilan', ['Consuelo', 'Poblacion', 'San Pedro']]]],
  ['Tarlac', [['Tarlac City', ['Poblacion', 'San Roque', 'Sto. Cristo', 'Tibag']], ['Capas', ['Aranguren', 'Bueno', 'Cristo Rey', 'Cubcub', 'Cutcut', 'Dolores', 'Estrada', 'Lawy', 'Manga', 'Maruglu', 'Sta. Juliana', 'Sto. Domingo', 'Talaga']], ['Concepcion', ['Poblacion', 'San Nicolas', 'Sta. Rosa']], ['Paniqui', ['Abogado', 'Nipaco', 'Poblacion']]]],
  ['Tawi-Tawi', [['Bongao', ['Pasiagan', 'Poblacion', 'Simandagit']], ['Sanga-Sanga', ['Bato-Bato', 'Poblacion', 'Tubig Indangan']], ['Panglima Sugala', ['Balimbing', 'Karaha', 'Poblacion']]]],
  ['Zambales', [['Olongapo City', ['Barretto', 'Poblacion', 'Sta. Rita']], ['Iba', ['Amungan', 'Bangantalinga', 'Poblacion']], ['Subic', ['Calapacuan', 'Matain', 'Poblacion']]]],
  ['Zamboanga del Norte', [['Dipolog City', ['Miputak', 'Poblacion', 'Sta. Isabel']], ['Dapitan City', ['Poblacion', 'San Vicente', 'Taguilon']], ['Sindangan', ['Bantayan', 'Dicayas', 'Poblacion']]]],
  ['Zamboanga del Sur', [['Pagadian City', ['Poblacion', 'San Pedro', 'Sta. Lucia']], ['Molave', ['Madasigon', 'Poblacion', 'Sudlon']], ['Aurora', ['La Paz', 'Poblacion', 'San Jose']]]],
  ['Zamboanga Sibugay', [['Ipil', ['Poblacion', 'Sanito', 'Taway']], ['Buug', ['La Perlita', 'Mabuhay', 'Poblacion']], ['Diplahan', ['Del Monte', 'Guinoman', 'Poblacion']]]],
]

export const provinces: ProvinceOption[] = rawProvinces
  .map(([name, cities]) => ({
    name,
    cities: cities.map(([city, barangays]) => ({ name: city, barangays })),
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

export function citiesFor(provinceName: string): CityOption[] {
  return provinces.find((province) => province.name === provinceName)?.cities ?? []
}

export function barangaysFor(provinceName: string, cityName: string): string[] {
  return citiesFor(provinceName).find((city) => city.name === cityName)?.barangays ?? []
}
