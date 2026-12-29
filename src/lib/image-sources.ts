// Where each artwork photo in public/images/ comes from: its Wikimedia
// Commons file page, where the author and licence can be checked. Paintings
// are faithful public-domain reproductions, except The Virgin and Child with
// Saint Anne and The Intervention of the Sabine Women, CC0 photos (Wilfredor,
// 2024); the sculpture photos are CC0.
// Files were downloaded at about 2000 px on the long edge and only resized
// or recompressed to stay light on phones (no crops, no filters).
//
// One exception (product owner, 21 Dec 2026; PRODUCT.md "Image rights"): the
// Palissy basin has no free photo anywhere, so it uses the photo from its own
// collections.louvre.fr record, which the Louvre's terms (art. 4.1.1.2 a)
// allow in digital educational publications with the record's credit and a
// permalink. Its entry here is that record's URL, not a Commons page.
//
// The National Gallery of Art's photos (PRODUCT.md "05 · Five museums") come
// from its open-access images, CC0, at 1920 px on the long edge through the
// NGA's IIIF service, recompressed only; their entry is the work's nga.gov page.
//
// The credit shown on the site comes from the content JSON
// (artwork.imageCredit); the About page links each photo to this page.

export const IMAGE_SOURCE: Record<string, string> = {
  // Palace Museum (PRODUCT.md "05 · Five museums"): public-domain scans of the scrolls and free-licence
  // photos on Wikimedia Commons. A handscroll is many metres long, so its level shows one section,
  // cut from the Commons file named here and said so in the credit ("Section of the scroll").
  "palace-museum-hall-of-supreme-harmony": "https://commons.wikimedia.org/wiki/File:20200110_Hall_of_Supreme_Harmony_courtyard-1.jpg",
  "palace-museum-along-the-river-during-the-qingming-festival": "https://commons.wikimedia.org/wiki/File:Alongtheriver_QingMing.jpg",
  "palace-museum-a-thousand-li-of-rivers-and-mountains": "https://commons.wikimedia.org/wiki/File:Wang_Ximeng._A_Thousand_Li_of_Rivers_and_Mountains._(Complete,_51,3x1191,5_cm)._1113._Palace_museum,_Beijing.jpg",
  "palace-museum-night-revels-of-han-xizai": "https://commons.wikimedia.org/wiki/File:Gu_Hongzhong%27s_Night_Revels_1_complete_scene.jpg",
  "palace-museum-ru-ware-tripod-censer": "https://commons.wikimedia.org/wiki/File:Light-sky-blue_Glazed_Zun_Container_with_Bowstring_Patterns,_Ru_Ware,_2017-05-21.jpg",
  "palace-museum-meridian-gate": "https://commons.wikimedia.org/wiki/File:Meridian_Gate_(Forbidden_City)_2015_December_(morning).jpg",
  "palace-museum-gate-of-supreme-harmony": "https://commons.wikimedia.org/wiki/File:Gate_of_Supreme_Harmony_20160826-4.jpg",
  "palace-museum-hall-of-central-harmony": "https://commons.wikimedia.org/wiki/File:20200110_Hall_of_Central_Harmony-2.jpg",
  "palace-museum-hall-of-preserving-harmony": "https://commons.wikimedia.org/wiki/File:2015-01-10_Hall_of_Preserving_Harmony_(Forbidden_City).jpg",
  "palace-museum-palace-of-heavenly-purity": "https://commons.wikimedia.org/wiki/File:Palace_of_Heavenly_Purity_(20220218132818).jpg",
  "palace-museum-hall-of-union-and-peace": "https://commons.wikimedia.org/wiki/File:%E4%BA%A4%E6%B3%B0%E6%AE%BF.JPG",
  "palace-museum-hall-of-mental-cultivation": "https://commons.wikimedia.org/wiki/File:Yangxindian.jpg",
  "palace-museum-nine-dragon-screen": "https://commons.wikimedia.org/wiki/File:Beijing_Forbidden_city_glazed-tile_nine_dragons_screen(small)(2008-08).jpg",
  "palace-museum-mid-autumn-letter": "https://commons.wikimedia.org/wiki/File:%E7%8E%8B%E7%8C%AE%E4%B9%8B%E8%A1%8C%E8%8D%89%E4%B9%A6%E4%B8%AD%E7%A7%8B%E5%B8%96%E5%8D%B7.png",
  "palace-museum-letter-to-boyuan": "https://commons.wikimedia.org/wiki/File:%E7%8E%8B%E7%8F%A3%E8%A1%8C%E4%B9%A6%E4%BC%AF%E8%BF%9C%E5%B8%96%E5%8D%B7.png",
  "palace-museum-pine-hawk-and-lingzhi": "https://commons.wikimedia.org/wiki/File:%E9%83%8E%E4%B8%96%E5%AE%81%E5%B5%A9%E7%8C%AE%E8%8B%B1%E8%8A%9D%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-sancai-camel-with-a-foreign-rider": "https://commons.wikimedia.org/wiki/File:Dinastia_tang,_figura_tricroma_(sancai)_di_cammello_e_cammelliere,_618-907_ca.jpg",
  "palace-museum-water-ma-yuan": "https://commons.wikimedia.org/wiki/File:%E9%A9%AC%E8%BF%9C%E6%B0%B4%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-ge-ware-vase": "https://commons.wikimedia.org/wiki/File:%E5%93%A5%E7%AA%91%E7%81%B0%E9%9D%92%E9%87%89%E8%83%86%E5%BC%8F%E7%93%B608908.jpg",
  "palace-museum-ge-zhichuan-moving-his-home": "https://commons.wikimedia.org/wiki/File:Wang_Meng._Ge_Zhichuan_Moving_his_Dwelling._ca._1360s_139x58cm_Palace_Museum_Beijing1.jpg",
  "palace-museum-playing-go-before-a-double-screen": "https://commons.wikimedia.org/wiki/File:%E5%91%A8%E6%96%87%E7%9F%A9%E9%87%8D%E5%B1%8F%E4%BC%9A%E6%A3%8B%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-thatched-hall-in-a-peach-village": "https://commons.wikimedia.org/wiki/File:%E4%BB%87%E8%8B%B1%E6%A1%83%E6%9D%91%E8%8D%89%E5%A0%82%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-zhiping-letter": "https://commons.wikimedia.org/wiki/File:%E8%8B%8F%E8%BD%BC%E8%A1%8C%E4%B9%A6%E6%B2%BB%E5%B9%B3%E5%B8%96%E5%8D%B7.png",
  "palace-museum-poem-for-zhang-haohao": "https://commons.wikimedia.org/wiki/File:%E6%9D%9C%E7%89%A7%E8%A1%8C%E4%B9%A6%E5%BC%A0%E5%A5%BD%E5%A5%BD%E8%AF%97%E5%8D%B7.png",
  "palace-museum-scroll-for-zhu-shangzuo": "https://commons.wikimedia.org/wiki/File:%E9%BB%84%E5%BA%AD%E5%9D%9A%E8%8D%89%E4%B9%A6%E8%AF%B8%E4%B8%8A%E5%BA%A7%E5%B8%96%E5%8D%B7.png",
  "palace-museum-poems-written-at-tiaoxi": "https://commons.wikimedia.org/wiki/File:%E7%B1%B3%E8%8A%BE%E8%A1%8C%E4%B9%A6%E8%8B%95%E6%BA%AA%E8%AF%97%E5%8D%B7.png",
  "palace-museum-ink-flowers-in-nine-sections": "https://commons.wikimedia.org/wiki/File:%E5%BE%90%E6%B8%AD%E5%A2%A8%E8%8A%B1%E4%B9%9D%E6%AE%B5%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-returning-boats-on-a-snowy-river": "https://commons.wikimedia.org/wiki/File:%E8%B5%B5%E4%BD%B6%E9%9B%AA%E6%B1%9F%E5%BD%92%E6%A3%B9%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-court-ladies-of-former-shu": "https://commons.wikimedia.org/wiki/File:%E5%94%90%E5%AF%85%E7%8E%8B%E8%9C%80%E5%AE%AB%E5%A6%93%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-letter-on-recovering-from-illness": "https://commons.wikimedia.org/wiki/File:%E9%99%86%E6%9C%BA%E8%8D%89%E9%9A%B6%E5%B9%B3%E5%A4%8D%E5%B8%96%E5%8D%B7.png",
  "palace-museum-spring-outing": "https://commons.wikimedia.org/wiki/File:%D0%A7%D0%B6%D0%B0%D0%BD%D1%8C_%D0%A6%D0%B7%D1%8B%D1%86%D1%8F%D0%BD%D1%8C._%D0%92%D0%B5%D1%81%D0%B5%D0%BD%D0%BD%D1%8F%D1%8F_%D0%BF%D1%80%D0%BE%D0%B3%D1%83%D0%BB%D0%BA%D0%B0.%D0%93%D1%83%D0%B3%D1%83%D0%BD%2C_%D0%9F%D0%B5%D0%BA%D0%B8%D0%BD..jpg",
  "palace-museum-listening-to-the-qin": "https://commons.wikimedia.org/wiki/File:%E8%B5%B5%E4%BD%B6%E5%90%AC%E7%90%B4%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-sketches-of-birds-and-insects": "https://commons.wikimedia.org/wiki/File:%E9%BB%84%E7%AD%8C%E5%86%99%E7%94%9F%E7%8F%8D%E7%A6%BD%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-xiao-and-xiang-rivers": "https://commons.wikimedia.org/wiki/File:%E8%91%A3%E6%BA%90%E6%BD%87%E6%B9%98%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-khitan-horsemen-at-rest": "https://commons.wikimedia.org/wiki/File:%E8%83%A1%E7%93%8C%E5%8D%93%E6%AD%87%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-cold-pines-by-a-secluded-stream": "https://commons.wikimedia.org/wiki/File:%E5%80%AA%E7%93%92%E5%B9%BD%E6%B6%A7%E5%AF%92%E6%9D%BE%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-old-trees-level-distance": "https://commons.wikimedia.org/wiki/File:%E9%83%AD%E7%86%99%E7%AA%A0%E7%9F%B3%E5%B9%B3%E8%BF%9C%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-fishing-village-under-light-snow": "https://commons.wikimedia.org/wiki/File:%E7%8E%8B%E8%AF%9C%E6%B8%94%E6%9D%91%E5%B0%8F%E9%9B%AA%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-watering-horses-in-autumn-fields": "https://commons.wikimedia.org/wiki/File:Zhao_Mengfu._Horse_Herding_in_Autumn_Countryside_1312_23%2C6%D1%8559%D1%81%D0%BC%2C_Palace_Museum%2C_Beijing.jpg",
  "palace-museum-the-fisherman-wu-zhen": "https://commons.wikimedia.org/wiki/File:%E5%90%B4%E9%95%87%E6%B8%94%E7%88%B6%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-nine-peaks-after-snow": "https://commons.wikimedia.org/wiki/File:Huang_Gongwang._Nine_Picks_After_Snow._116%2C4_x54%2C8_cm._Palace_Museum%2C_Beijing.jpg",
  "palace-museum-dancing-and-singing": "https://commons.wikimedia.org/wiki/File:%E9%A9%AC%E8%BF%9C%E8%B8%8F%E6%AD%8C%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-harmony-and-unity": "https://commons.wikimedia.org/wiki/File:%E6%9C%B1%E8%A7%81%E6%B7%B1%E4%B8%80%E5%9B%A2%E5%92%8C%E6%B0%94%E5%9B%BE%E8%BD%B4.jpg",
  "palace-museum-cotton-rose-and-golden-pheasant": "https://commons.wikimedia.org/wiki/File:%E8%B5%B5%E4%BD%B6%E8%8A%99%E8%93%89%E9%94%A6%E9%B8%A1%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-banquet-in-the-garden-of-ten-thousand-trees": "https://commons.wikimedia.org/wiki/File:%E9%83%8E%E4%B8%96%E5%AE%81%E7%AD%89%E4%B8%87%E6%A0%91%E5%9B%AD%E8%B5%90%E5%AE%B4%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-yongzheng-twelve-months": "https://commons.wikimedia.org/wiki/File:%E9%9B%8D%E6%AD%A3%E5%8D%81%E4%BA%8C%E6%9C%88%E8%A1%8C%E4%B9%90%E5%9B%BE%E8%BD%B4%E4%B9%8B%E6%AD%A3%E6%9C%88%E8%A7%82%E7%81%AF.png",
  "palace-museum-qianlong-emperors-new-year-pleasures": "https://commons.wikimedia.org/wiki/File:%E9%83%8E%E4%B8%96%E5%AE%81%E7%AD%89%E4%B9%BE%E9%9A%86%E5%B8%9D%E5%B2%81%E6%9C%9D%E8%A1%8C%E4%B9%90%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-jun-ware-zun": "https://commons.wikimedia.org/wiki/File:Moon-white_Glazed_Zun_Vessel_with_Vertical_Ridges%2C_Jun_Ware%2C_2016-09.jpg",
  "palace-museum-ding-ware-child-pillow": "https://commons.wikimedia.org/wiki/File:Baby_pillow.JPG",
  "palace-museum-vase-with-many-glazes": "https://commons.wikimedia.org/wiki/File:13_Glazed_Vase.jpg",
  "palace-museum-longquan-tripod-censer": "https://commons.wikimedia.org/wiki/File:Celadon_Tripod_Incense_Burner_with_Bowstring_Patterns,_Longquan_Ware.jpg",
  "palace-museum-square-lei-of-ya-xu": "https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E9%85%97%E6%96%B9%E7%BD%8D.png",
  "palace-museum-square-ding-of-xiaochen": "https://commons.wikimedia.org/wiki/File:%E5%B0%8F%E8%87%A3%E2%BF%B1%E5%8D%88%E5%8F%A3%E6%96%B9%E9%BC%8E-%E5%95%86-%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2.jpg",
  "palace-museum-bathing-horses": "https://commons.wikimedia.org/wiki/File:Zhao_Mengfu._Bathing_Horses._28.1_x_155.5_cm_Palace_Museum%2C_Beijing..jpg",
  "palace-museum-wise-and-benevolent-women": "https://commons.wikimedia.org/wiki/File:Gu_Kaizhi._Wise_and_Benevolent_Women._Scroll._Song_copy_of_4_century_work._Palace_museum%2C_Beizing.jpg",
  "palace-museum-ode-to-the-nymph-of-the-luo-river": "https://commons.wikimedia.org/wiki/File:%E8%B5%B5%E5%AD%9F%E9%A0%AB%E8%A1%8C%E4%B9%A6%E6%B4%9B%E7%A5%9E%E8%B5%8B%E5%8D%B7.png",
  "palace-museum-landscapes-of-the-four-seasons": "https://commons.wikimedia.org/wiki/File:%E5%88%98%E6%9D%BE%E5%B9%B4%E5%9B%9B%E6%99%AF%E5%B1%B1%E6%B0%B4%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-jade-mountain-yu-taming-the-flood": "https://www.dpm.org.cn/collection/jade/228206.html",
  "palace-museum-cup-of-eternal-stability": "https://commons.wikimedia.org/wiki/File:%E9%87%91%E7%93%AF%E6%B0%B8%E5%9B%BA%E6%9D%AF_%E6%95%85%E5%AE%AB%E7%8F%8D%E5%AE%9D%E9%A6%86.jpg",
  "palace-museum-qianlong-emperor-in-ceremonial-armour": "https://commons.wikimedia.org/wiki/File:The_Qianlong_Emperor_in_Ceremonial_Armour_on_Horseback.jpg",
  "palace-museum-majiayao-jar-with-frog-pattern": "https://commons.wikimedia.org/wiki/File:Neolitico,_cultura_di_majiayao,_tipo_machang,_vaso_dipinto_con_motivo_a_rane,_2400-2000_ac_ca.jpg",
  "palace-museum-cizhou-pillow-with-a-lion": "https://commons.wikimedia.org/wiki/File:Pillow_with_black_lion_design_on_a_white_ground,_Cizhou_ware.jpg",
  "palace-museum-lotus-and-crane-square-hu": "https://www.dpm.org.cn/collection/bronze/234667.html",
  "palace-museum-clock-with-a-writing-figure": "https://www.dpm.org.cn/collection/clock/234721.html",
  "palace-museum-corner-towers": "https://commons.wikimedia.org/wiki/File:Forbidden_City_(25737200388).jpg",
  "palace-museum-five-oxen": "https://commons.wikimedia.org/wiki/File:%E9%9F%A9%E6%BB%89%E4%BA%94%E7%89%9B%E5%9B%BE%E5%8D%B7.png",
  "palace-museum-emperor-taizong-receiving-the-tibetan-envoy": "https://commons.wikimedia.org/wiki/File:Buliantu.jpg",
  "palace-museum-preface-to-the-orchid-pavilion": "https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E9%BE%8D%E8%98%AD%E4%BA%AD%E5%BA%8F%E5%85%A8.JPG",
  "palace-museum-nymph-of-the-luo-river": "https://commons.wikimedia.org/wiki/File:%E9%A1%BE%E6%81%BA%E4%B9%8B%E6%B4%9B%E7%A5%9E%E8%B5%8B%E5%9B%BE%E5%8D%B7%EF%BC%88%E5%AE%8B%E6%91%B9%EF%BC%89.png",
  "palace-museum-guan-ware-vase": "https://commons.wikimedia.org/wiki/File:Celadon_Vase_with_Bowstring_Patterns,_Guan_Ware,_2016-09.jpg",
  "palace-museum-qin-warrior": "https://commons.wikimedia.org/wiki/File:Dinastia_qin,_guarrieri_e_cavallo_in_terracotta,_dal_mausoleo_di_qin_shihuang,_lintong,_shaanxi,_221-207_ca_ca,_01.jpg",
  "palace-museum-gold-celestial-globe": "https://commons.wikimedia.org/wiki/File:Dianstia_qing%2C_regno_di_qianlong%2C_globo_celeste%2C_in_oro_e_perle%2C_1736-95_ca.jpg",
  "palace-museum-chenghua-chicken-cup": "https://commons.wikimedia.org/wiki/File:Urn-shaped_Cup_with_Chicken_Design_in_Contrasting_Colors%2C_2017-05-21_01.jpg",
  "palace-museum-dragon-throne": "https://commons.wikimedia.org/wiki/File:DragonThroneHallofSupremeHarmony.jpg",
  "palace-museum-stone-drums-of-qin": "https://commons.wikimedia.org/wiki/File:Stone_Drum_Er_Shi.jpg",
  "palace-museum-admonitions-scroll-song-copy": "https://commons.wikimedia.org/wiki/File:Admonitions_Scroll_Scene_1_%28Song_copy%29.jpg",
  "palace-museum-ten-thousand-nations-coming-to-pay-tribute": "https://commons.wikimedia.org/wiki/File:%E4%B8%87%E5%9B%BD%E6%9D%A5%E6%9C%9D%E5%9B%BE%E8%BD%B4.%E6%B8%85.%E7%BB%A2%E6%9C%AC%E8%AE%BE%E8%89%B2.25319x35632.%E5%8C%97%E4%BA%AC%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2%E8%97%8F.jpg",
  "palace-museum-sancai-ewer-with-a-phoenix-head": "https://commons.wikimedia.org/wiki/File:Tricolor_Pottery_Ewer_with_a_Phoenix-head_Spout_01.jpg",
  "palace-museum-yaozhou-vase-with-carved-lotus": "https://commons.wikimedia.org/wiki/File:Celadon_Vase_with_Incised_Lotus_Design_and_Double_Ears%2C_Yaozhou_Ware.jpg",
  "palace-museum-qingbai-ewer-and-warming-bowl": "https://commons.wikimedia.org/wiki/File:Bluish_white_Glazed_Ewer_and_Warming_Bowl_with_Carved_Floral_Design%2C_Jingdezhen_Ware.jpg",
  "palace-museum-tiger-shaped-pillow": "https://commons.wikimedia.org/wiki/File:Painted_tiger-shaped_pillow.jpg",
  "palace-museum-imperial-garden": "https://commons.wikimedia.org/wiki/File:%E6%95%85%E5%AE%AB%E5%BE%A1%E8%8A%B1%E5%9B%AD_-_panoramio.jpg",
  "palace-museum-springs-peaceful-message": "https://commons.wikimedia.org/wiki/File:%E9%83%8E%E4%B8%96%E5%AE%81%E5%B9%B3%E5%AE%89%E6%98%A5%E4%BF%A1%E5%9B%BE%E8%BD%B4.png",
  "palace-museum-yuan-openwork-jar-in-blue-and-red": "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E8%8A%B1%E9%87%89%E9%87%8C%E7%BA%A2%E9%95%82%E9%9B%95%E7%9B%96%E7%BD%90.jpg",
  "palace-museum-lushan-ware-waist-drum": "https://commons.wikimedia.org/wiki/File:Speckle-glazed_Waist_Drum%2C_Lushan_Ware%2C_2016-09.jpg",
  "palace-museum-palace-of-earthly-tranquility": "https://commons.wikimedia.org/wiki/File:Palace_of_Earthly_Tranquility_(20220218133044).jpg",
  "palace-museum-gate-of-divine-prowess": "https://commons.wikimedia.org/wiki/File:Forbidden_City_Beijing_Shenwumen_Gate.JPG",
  "palace-museum-hall-of-literary-glory": "https://commons.wikimedia.org/wiki/File:%E6%96%87%E5%8D%8E%E6%AE%BF.JPG",
  "palace-museum-pavilion-of-literary-profundity": "https://commons.wikimedia.org/wiki/File:Wen_Yuan_Chamber.JPG",
  "palace-museum-qianlong-garden": "https://commons.wikimedia.org/wiki/File:%E4%B9%BE%E9%9A%86%E8%8A%B1%E5%9B%AD.jpg",
  // Uffizi (PRODUCT.md "05 · Five museums"): faithful public-domain reproductions on Wikimedia Commons.
  "uffizi-birth-of-venus": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
  "uffizi-annunciation-leonardo": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_Annunciazione_-_Google_Art_Project.jpg",
  "uffizi-doni-tondo": "https://commons.wikimedia.org/wiki/File:Michelangelo_Buonarroti_-_Tondo_Doni_-_Google_Art_Project.jpg",
  "uffizi-madonna-of-the-goldfinch": "https://commons.wikimedia.org/wiki/File:Raffaello_Sanzio_-_Madonna_del_Cardellino_-_Google_Art_Project.jpg",
  "uffizi-venus-of-urbino": "https://commons.wikimedia.org/wiki/File:Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg",
  "uffizi-primavera": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg",
  "uffizi-baptism-of-christ": "https://commons.wikimedia.org/wiki/File:Verrocchio,_Leonardo_da_Vinci_-_Battesimo_di_Cristo_-_Google_Art_Project.jpg",
  "uffizi-adoration-of-the-magi-leonardo": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg",
  "uffizi-adoration-of-the-magi-filippino": "https://commons.wikimedia.org/wiki/File:Filippino_Lippi_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg",
  "uffizi-ognissanti-maesta": "https://commons.wikimedia.org/wiki/File:Giotto,_1267_Around-1337_-_Maestà_-_Google_Art_Project.jpg",
  "uffizi-santa-trinita-maesta": "https://commons.wikimedia.org/wiki/File:Cimabue_-_Maestà_di_Santa_Trinita_-_Google_Art_Project.jpg",
  "uffizi-adoration-of-the-magi-gentile": "https://commons.wikimedia.org/wiki/File:Gentile_da_Fabriano_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg",
  "uffizi-sacrifice-of-isaac": "https://commons.wikimedia.org/wiki/File:Sacrifice_of_Isaac-Caravaggio_(Uffizi).jpg",
  "uffizi-bacchus": "https://commons.wikimedia.org/wiki/File:Bacchus_by_Caravaggio_1.jpg",
  "uffizi-madonna-with-the-long-neck": "https://commons.wikimedia.org/wiki/File:Parmigianino_-_Madonna_and_Child_with_Angels,_known_as_the_Madonna_with_the_Long_Neck.jpg",
  "uffizi-medici-venus": "https://commons.wikimedia.org/wiki/File:Cleomene_di_Apollodoro,_venere_medici,_I_secolo_ac_ca.jpg",
  "uffizi-pallas-and-the-centaur": "https://commons.wikimedia.org/wiki/File:Pallade_col_Centauro,_Sandro_Botticelli_(1482).jpg",
  "uffizi-calumny-of-apelles": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_La_calumnia_de_Apeles.jpg",
  "uffizi-raphael-self-portrait": "https://commons.wikimedia.org/wiki/File:Raffaello_Sanzio.jpg",
  "uffizi-flora": "https://commons.wikimedia.org/wiki/File:Tiziano_-_Flora_-_Google_Art_Project.jpg",
  "uffizi-rucellai-madonna": "https://commons.wikimedia.org/wiki/File:Duccio_-_Rucellai_Madonna.jpg",
  "uffizi-madonna-of-the-magnificat": "https://commons.wikimedia.org/wiki/File:Magnificat_Madonna_-_Botticelli_(uffici)_b.jpg",
  "uffizi-adoration-of-the-shepherds-van-der-goes": "https://commons.wikimedia.org/wiki/File:Hugo_van_der_Goes_-_Portinari_Triptych_(c._1477).jpg",
  "uffizi-laocoon-bandinelli": "https://commons.wikimedia.org/wiki/File:Laocoonte_Baccio_Bandinelli_Firenze.jpg",
  "uffizi-presentation-at-the-temple": "https://commons.wikimedia.org/wiki/File:Ambrogio_Lorenzetti_-_Presentazione_di_Gesù_al_tempio_-_Google_Art_Project.jpg",
  "uffizi-coronation-of-the-virgin-lorenzo-monaco": "https://commons.wikimedia.org/wiki/File:Lorenzo_Monaco_-_Incoronazione_della_Vergine_-_Google_Art_Project.jpg",
  "uffizi-madonna-and-saints-veneziano": "https://commons.wikimedia.org/wiki/File:Domenico_Veneziano_-_Pala_di_Santa_Lucia_dei_Magnoli_-_Google_Art_Project.jpg",
  "uffizi-pazzi-madonna-castagno": "https://commons.wikimedia.org/wiki/File:Andrea_del_Castagno_-_Madonna_and_Child_with_Saints_-_WGA00325.jpg",
  "uffizi-glorification-of-mary": "https://commons.wikimedia.org/wiki/File:Fra%27_Angelico_-_Incoronazione_della_Vergine_-_Google_Art_Project.jpg",
  "uffizi-annunciation-simone-martini": "https://commons.wikimedia.org/wiki/File:Simone_Martini_%E2%80%94_Annunciation_with_St._Margaret_and_St._Ansanus.jpg",
  "uffizi-duke-and-duchess-of-urbino": "https://commons.wikimedia.org/wiki/File:Piero_della_Francesca_044.jpg",
  "uffizi-lamentation-giottino": "https://commons.wikimedia.org/wiki/File:Giottino_-_Piet%C3%A0_di_San_Remigio_-_Google_Art_Project.jpg",
  "uffizi-coronation-of-the-virgin-lippi": "https://commons.wikimedia.org/wiki/File:Fra_Filippo_Lippi_007.jpg",
  "uffizi-lippi-madonna-and-child-with-two-angels": "https://commons.wikimedia.org/wiki/File:Madonna_and_Child_with_two_Angels_%28by_Filippo_Lippi%29_%E2%80%93_Galleria_degli_Uffizi%2C_Florence.jpg",
  "uffizi-madonna-of-the-pomegranate": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_Madonna_della_melagrana_1487.jpg",
  "uffizi-annunciation-botticelli": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_Annunciazione_di_Cestello.jpg",
  "uffizi-hercules-and-antaeus": "https://commons.wikimedia.org/wiki/File:Antonio_del_Pollaiolo,_Ercole_e_Anteo,_1470-75_ca._(Uffizi).jpg",
  "uffizi-fortitude": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_Fortitudo_-_Uffizi.jpg",
  "uffizi-adoration-of-the-magi-durer": "https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg",
  "uffizi-adoration-of-the-magi-botticelli": "https://commons.wikimedia.org/wiki/File:Zanobi-Altar.jpg",
  "uffizi-pieta-perugino": "https://commons.wikimedia.org/wiki/File:Pietro_Perugino_cat19.jpg",
  "uffizi-oration-in-the-garden": "https://commons.wikimedia.org/wiki/File:Pietro_Perugino_cat20.jpg",
  "uffizi-perseus-frees-andromeda": "https://commons.wikimedia.org/wiki/File:Piero_di_Cosimo_-_Liberazione_di_Andromeda_-_Google_Art_Project.jpg",
  "uffizi-saint-john-the-baptist-raphael": "https://commons.wikimedia.org/wiki/File:John_the_Baptist_in_the_wilderness_(by_Raffaello_Sanzio)_–_Tribuna_degli_Uffizi,_Florence.jpg",
  "uffizi-madonna-and-four-saints-rosso": "https://commons.wikimedia.org/wiki/File:Rosso_Fiorentino_-_Spedalingo_Altarpiece_-_Google_Art_Project.jpg",
  "uffizi-annunciation-lorenzo-di-credi": "https://commons.wikimedia.org/wiki/File:Lorenzo_di_credi,_annunciazione_1480_01.jpg",
  "uffizi-adoration-of-the-magi-ghirlandaio": "https://commons.wikimedia.org/wiki/File:Domenico_Ghirlandaio_002.jpg",
  "uffizi-madonna-of-the-harpies": "https://commons.wikimedia.org/wiki/File:Andrea_del_Sarto_-_Madonna_delle_Arpie_-_Google_Art_Project.jpg",
  "uffizi-galeazzo-maria-sforza": "https://commons.wikimedia.org/wiki/File:Pollaiuolo,_Piero_-Portrait_of_Galeazzo_Maria_Sforza_-_inv._1890_1492.jpeg",
  "uffizi-san-barnaba-altarpiece": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_003.jpg",
  "uffizi-visitation-albertinelli": "https://commons.wikimedia.org/wiki/File:Albertinelli_Visitation.jpg",
  "uffizi-moses-defends-the-daughters-of-jethro": "https://commons.wikimedia.org/wiki/File:Rosso_Fiorentino_-_Moses_defending_the_Daughters_of_Jethro_-_Web_Gallery_of_Art.jpg",
  "uffizi-cosimo-the-elder": "https://commons.wikimedia.org/wiki/File:Pontormo_-_Ritratto_di_Cosimo_il_Vecchio_-_Google_Art_Project.jpg",
  "uffizi-supper-at-emmaus": "https://commons.wikimedia.org/wiki/File:Pontormo_-_Cena_in_Emmaus_-_Google_Art_Project.jpg",
  "uffizi-eleonora-gonzaga": "https://commons.wikimedia.org/wiki/File:Tizian_-_Porträt_der_Eleonora_Gonzaga.jpg",
  "uffizi-francesco-maria-della-rovere": "https://commons.wikimedia.org/wiki/File:Portrait_of_Francesco_Maria_della_Rovere,_Duke_of_Urbino_(by_Titian)_–_Galleria_degli_Uffizi,_Florence.jpg",
  "uffizi-david-with-the-head-of-goliath": "https://commons.wikimedia.org/wiki/File:David_with_the_Head_of_Goliath_(by_Guido_Reni)_-_Uffizi_Gallery,_Florence.jpg",
  "uffizi-resurrection-of-lazarus-froment": "https://commons.wikimedia.org/wiki/File:Nicolas_Froment_-_Triptych_-_WGA8309.jpg",
  "uffizi-bartolomeo-panciatichi": "https://commons.wikimedia.org/wiki/File:Painting_-_Portrait_of_Bartolomeo_Panciatichi_by_Bronzino.jpg",
  "uffizi-bia-de-medici": "https://commons.wikimedia.org/wiki/File:Bia_di_Cosimo_de‘_Medici,_by_Agnolo_Bronzino.jpg",
  "uffizi-alessandro-de-medici": "https://commons.wikimedia.org/wiki/File:Alessandro_de_Medici_Ruestung.jpg",
  "uffizi-adoration-of-the-child-correggio": "https://commons.wikimedia.org/wiki/File:Correggio_-_La_Vergine_che_adora_il_Bambino_-_Google_Art_Project.jpg",
  "uffizi-adoration-of-the-child-honthorst": "https://commons.wikimedia.org/wiki/File:Gherardo_delle_Notti_o_Gheritt_van_Hontorst_-_Adorazione_del_Bambino_-_Google_Art_Project.jpg",
  "uffizi-vigee-le-brun-self-portrait": "https://commons.wikimedia.org/wiki/File:Self-portrait_(by_Elisabeth_Vigée-Lebrun)_–_Galleria_degli_Uffizi,_Florence.jpg",
  "uffizi-three-panels-mantegna": "https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_-_Trittico_-_Google_Art_Project.jpg",
  "uffizi-mantegna-portrait-prelate": "https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_110.jpg",
  "uffizi-signorelli-madonna-with-child": "https://commons.wikimedia.org/wiki/File:Luca_Signorelli_006.jpg",
  "uffizi-three-saints-pollaiolo": "https://commons.wikimedia.org/wiki/File:Antonio_e_piero_del_pollaiolo,_santi_vincenzo,_jacopo_e_eustachio,_da_cappella_del_cardinale_di_portogallo.jpg",
  "uffizi-prudence-piero-pollaiolo": "https://commons.wikimedia.org/wiki/File:Piero_del_Pollaiolo_prudence.jpg",
  "uffizi-madonna-del-roseto": "https://commons.wikimedia.org/wiki/File:Madonna-del-roseto-Botticelli.jpg",
  "uffizi-madonna-col-bambino-in-gloria": "https://commons.wikimedia.org/wiki/File:Botticelli,_madonna_in_gloria_di_serafini.jpg",
  "uffizi-sant-ambrogio-altarpiece-botticelli": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_Madonna_and_Child_with_Six_Saints_01.jpg",
  "uffizi-correggio-rest-on-the-flight-into-egypt": "https://commons.wikimedia.org/wiki/File:Correggio_059.jpg",
  "uffizi-parmigianino-madonna-zachariah": "https://commons.wikimedia.org/wiki/File:Parmigianino_Madonna_con_Bambino_e_Santi_(Madonna_di_San_Zaccaria),_-_Google_Art_Project.jpg",
  "uffizi-apollino": "https://commons.wikimedia.org/wiki/File:Sommer,_Giorgio_(1834-1914)_-_n._2945_-_Apolino_-_Firenze.jpg",
  "uffizi-knife-grinder": "https://commons.wikimedia.org/wiki/File:Arrotino-Tribuna-Uffizi_Gallery.jpg",
  "uffizi-wrestlers": "https://commons.wikimedia.org/wiki/File:Uffizi_wrestlers.jpg",
  "uffizi-battle-of-san-romano": "https://commons.wikimedia.org/wiki/File:Uccello_%E2%80%94_the_Battle_of_San_Romano.jpg",
  "uffizi-charity-pollaiolo": "https://commons.wikimedia.org/wiki/File:Piero_del_Pollaiolo_charity.jpg",
  "uffizi-lamentation-bellini": "https://commons.wikimedia.org/wiki/File:Giovanni_bellini,_compianto_degli_Uffizi.jpg",
  "uffizi-angel-playing-the-lute": "https://commons.wikimedia.org/wiki/File:Rosso_Fiorentino_-_Musician_Angel_-_WGA20116.jpg",
  "uffizi-salome-luini": "https://commons.wikimedia.org/wiki/File:Bernardino_Luini_Herodias.jpg",
  "uffizi-allegory-of-hercules": "https://commons.wikimedia.org/wiki/File:Dosso_Dossi_004.jpg",
  "uffizi-lucrezia-panciatichi": "https://commons.wikimedia.org/wiki/File:Angelo_Bronzino_-_Portrait_of_Lucrezia_Panciatichi_-_WGA3266.jpg",
  "uffizi-giuseppe-da-porto": "https://commons.wikimedia.org/wiki/File:Count_Iseppo_da_Porto,_by_Paolo_Veronese.jpg",
  "uffizi-saints-john-and-francis-el-greco": "https://commons.wikimedia.org/wiki/File:El_Greco_-_Sts_John_and_Francis_-_WGA10549.jpg",
  "uffizi-judith-beheading-holofernes": "https://commons.wikimedia.org/wiki/File:Artemisia_Gentileschi_-_Giuditta_decapita_Oloferne_-_Google_Art_Project.jpg",
  "uffizi-cosimo-ii-family-sustermans": "https://commons.wikimedia.org/wiki/File:Portrait_Maria_Magdalena_von_%C3%96sterreich_mit_Cosimo_II._und_Ferdinandino_II.jpg",
  "uffizi-porzia": "https://commons.wikimedia.org/wiki/File:Fra_bartolomeo,_porzia.jpg",
  "uffizi-portrait-of-a-lady-pollaiolo": "https://commons.wikimedia.org/wiki/File:Antonio_Pollaiuolo_004.jpg",
  "uffizi-holy-family-signorelli": "https://commons.wikimedia.org/wiki/File:Signorelli,_sacra_famiglia_di_parte_guelfa,_uffizi,_diam._124_cm.jpg",
  "uffizi-sant-anna-metterza": "https://commons.wikimedia.org/wiki/File:Masaccio_Masolino_-_Sant%27Anna_Metterza_-_Google_Art_Project.jpg",
  "uffizi-madonna-della-loggia": "https://commons.wikimedia.org/wiki/File:MadonnaLoggiaBotticelli.jpg",
  "uffizi-incarnation-piero-di-cosimo": "https://commons.wikimedia.org/wiki/File:Piero_di_Cosimo_Incarnation_of_Jesus_01.jpg",
  "uffizi-saint-jerome-bellini": "https://commons.wikimedia.org/wiki/File:Giovanni_Bellini_—_Saint_Jerome_Reading_in_the_Desert.jpg",
  "uffizi-eleonora-di-toledo": "https://commons.wikimedia.org/wiki/File:Bronzino_-_Eleonora_di_Toledo_col_figlio_Giovanni_-_Google_Art_Project.jpg",
  "uffizi-vulcans-forge": "https://commons.wikimedia.org/wiki/File:Giorgio_Vasari_002.jpg",
  "uffizi-sacred-allegory": "https://commons.wikimedia.org/wiki/File:Giovanni_Bellini_—_Holy_Allegory.jpg",
  "uffizi-madonna-of-the-caves": "https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_104.jpg",
  "uffizi-susanna-and-the-elders": "https://commons.wikimedia.org/wiki/File:Lorenzo_Lotto_058.jpg",
  // Bonus (PRODUCT.md "Bonus: a small museum next door"): Galleria dell'Accademia, CC BY-SA 3.0 (Jörg Bittner Unna; denoised by Wilfredor).
  "uffizi-david-michelangelo": "https://commons.wikimedia.org/wiki/File:%27David%27_by_Michelangelo_Fir_JBU005_denoised.jpg",
  // National Gallery of Art, open access (CC0).
  "nga-ginevra-de-benci": "https://www.nga.gov/artworks/50724-ginevra-de-benci-obverse",
  "nga-feast-of-the-gods": "https://www.nga.gov/artworks/1138-feast-gods",
  "nga-annunciation-van-eyck": "https://www.nga.gov/artworks/46-annunciation",
  "nga-woman-with-a-sunflower": "https://www.nga.gov/artworks/46573-woman-sunflower",
  "nga-watson-and-the-shark": "https://www.nga.gov/artworks/46471-watson-and-shark",
  "nga-george-washington": "https://www.nga.gov/artworks/56916-george-washington",
  "nga-emperor-napoleon-in-his-study-at-the-tuileries": "https://www.nga.gov/artworks/46114-emperor-napoleon-his-study-tuileries",
  "nga-little-dancer-aged-fourteen": "https://www.nga.gov/artworks/110292-little-dancer-aged-fourteen",
  "nga-chalice-of-the-abbot-suger-of-saint-denis": "https://www.nga.gov/artworks/1437-chalice-abbot-suger-saint-denis",
  "nga-niagara": "https://www.nga.gov/artworks/166436-niagara",
  "nga-woman-holding-a-balance": "https://www.nga.gov/artworks/1236-woman-holding-balance",
  "nga-daniel-in-the-lions-den": "https://www.nga.gov/artworks/50298-daniel-lions-den",
  "nga-alba-madonna": "https://www.nga.gov/artworks/26-alba-madonna",
  "nga-woman-with-a-parasol-madame-monet-and-her-son": "https://www.nga.gov/artworks/61379-woman-parasol-madame-monet-and-her-son",
  "nga-symphony-in-white-no-1-the-white-girl": "https://www.nga.gov/artworks/12198-symphony-white-no-1-white-girl",
  "nga-skater": "https://www.nga.gov/artworks/39729-skater-portrait-william-grant",
  "nga-la-mousme": "https://www.nga.gov/artworks/46626-la-mousme",
  "nga-lucretia": "https://www.nga.gov/artworks/83-lucretia",
  "nga-breezing-up": "https://www.nga.gov/artworks/30228-breezing-fair-wind",
  "nga-mrs-richard-brinsley-sheridan": "https://www.nga.gov/artworks/99-mrs-richard-brinsley-sheridan",
  "nga-venus-with-a-mirror": "https://www.nga.gov/artworks/41-venus-mirror",
  "nga-saint-george-and-the-dragon": "https://www.nga.gov/artworks/28-saint-george-and-dragon",
  "nga-railway": "https://www.nga.gov/artworks/43624-railway",
  "nga-voyage-of-life-childhood": "https://www.nga.gov/artworks/52450-voyage-life-childhood",
  "nga-wivenhoe-park-essex": "https://www.nga.gov/artworks/1147-wivenhoe-park-essex",
  "nga-lady-writing": "https://www.nga.gov/artworks/46437-lady-writing",
  "nga-polish-nobleman": "https://www.nga.gov/artworks/85-polish-nobleman",
  "nga-old-musician": "https://www.nga.gov/artworks/46637-old-musician",
  "nga-saint-martin-and-the-beggar": "https://www.nga.gov/artworks/1164-saint-martin-and-beggar",
  "nga-keelmen-heaving-in-coals-by-moonlight": "https://www.nga.gov/artworks/1225-keelmen-heaving-coals-moonlight",
  "nga-small-cowper-madonna": "https://www.nga.gov/artworks/1196-small-cowper-madonna",
  "nga-portrait-of-a-lady": "https://www.nga.gov/artworks/51-portrait-lady",
  "nga-marquesa-de-pontejos": "https://www.nga.gov/artworks/92-marquesa-de-pontejos",
  "nga-house-of-representatives": "https://www.nga.gov/artworks/166463-house-representatives",
  "nga-houses-of-parliament-sunset": "https://www.nga.gov/artworks/46523-houses-parliament-sunset",
  "nga-madame-moitessier": "https://www.nga.gov/artworks/32696-madame-moitessier",
  "nga-two-women-at-a-window": "https://www.nga.gov/artworks/1185-two-women-window",
  "nga-plum-brandy": "https://www.nga.gov/artworks/53034-plum-brandy",
  "nga-washington-family": "https://www.nga.gov/artworks/561-washington-family",
  "nga-jolly-flatboatmen": "https://www.nga.gov/artworks/75206-jolly-flatboatmen",
  "nga-girl-with-the-red-hat": "https://www.nga.gov/artworks/60-girl-red-hat",
  "nga-death-and-the-miser": "https://www.nga.gov/artworks/41645-death-and-miser",
  "nga-marchesa-brigida-spinola-doria": "https://www.nga.gov/artworks/46159-marchesa-brigida-spinola-doria",
  "nga-lackawanna-valley": "https://www.nga.gov/artworks/30776-lackawanna-valley",
  "nga-greek-slave": "https://www.nga.gov/artworks/166484-greek-slave",
  "nga-farmhouse-in-provence": "https://www.nga.gov/artworks/52178-farmhouse-provence",
  "nga-cardinal-pietro-bembo": "https://www.nga.gov/artworks/41638-cardinal-pietro-bembo",
  "nga-approach-to-venice": "https://www.nga.gov/artworks/117-approach-venice",
  "nga-young-girl-reading": "https://www.nga.gov/artworks/46303-young-girl-reading",
  "nga-still-life-with-fruit-and-nuts": "https://www.nga.gov/artworks/157462-still-life-fruit-and-nuts",
  "nga-adoration-of-the-magi": "https://www.nga.gov/artworks/41581-adoration-magi",
  "nga-bindo-altoviti": "https://www.nga.gov/artworks/12131-bindo-altoviti",
  "nga-laocoon": "https://www.nga.gov/artworks/33253-laocoon",
  "nga-fall-of-phaeton": "https://www.nga.gov/artworks/71349-fall-phaeton",
  "nga-fatata-te-miti": "https://www.nga.gov/artworks/46624-fatata-te-miti-sea",
  "nga-adoration-of-the-shepherds": "https://www.nga.gov/artworks/432-adoration-shepherds",
  "nga-madonna-and-child-durer": "https://www.nga.gov/artworks/41598-madonna-and-child-obverse",
  "nga-girl-with-a-flute": "https://www.nga.gov/artworks/1237-girl-flute",
  "nga-niccolini-cowper-madonna": "https://www.nga.gov/artworks/27-niccolini-cowper-madonna",
  "nga-girl-in-white": "https://www.nga.gov/artworks/46505-girl-white",
  "nga-annunciation-masolino": "https://www.nga.gov/artworks/18-annunciation",
  "nga-tobias-and-the-angel": "https://www.nga.gov/artworks/370-tobias-and-angel",
  "nga-lute-player": "https://www.nga.gov/artworks/46434-lute-player",
  "nga-needlewoman": "https://www.nga.gov/artworks/88-needlewoman",
  "nga-lady-in-her-bath": "https://www.nga.gov/artworks/46112-lady-her-bath",
  "nga-nativity": "https://www.nga.gov/artworks/47-nativity",
  "nga-david-with-the-head-of-goliath": "https://www.nga.gov/artworks/1145-david-head-goliath",
  "nga-portrait-of-lorenzo-di-credi": "https://www.nga.gov/artworks/1177-portrait-lorenzo-di-credi",
  "nga-monsignor-francesco-barberini": "https://www.nga.gov/artworks/46201-monsignor-francesco-barberini",
  "nga-lady-elizabeth-delme-and-her-children": "https://www.nga.gov/artworks/102-lady-elizabeth-delme-and-her-children",
  "nga-episode-from-the-life-of-publius-cornelius-scipio": "https://www.nga.gov/artworks/41589-episode-life-publius-cornelius-scipio",
  "nga-return-of-the-prodigal-son": "https://www.nga.gov/artworks/34956-return-prodigal-son",
  "nga-lady-caroline-howard": "https://www.nga.gov/artworks/113-lady-caroline-howard",
  "nga-portrait-of-a-youth": "https://www.nga.gov/artworks/21-portrait-youth",
  "nga-martyrdom-of-saint-bartholomew": "https://www.nga.gov/artworks/72037-martyrdom-saint-bartholomew",
  "nga-square-of-saint-marks-venice": "https://www.nga.gov/artworks/32588-square-saint-marks-venice",
  "nga-lorenzo-de-medici": "https://www.nga.gov/artworks/12189-lorenzo-de-medici",
  "nga-odalisque": "https://www.nga.gov/artworks/46682-odalisque",
  "nga-chaim-soutine": "https://www.nga.gov/artworks/46522-chaim-soutine",
  "nga-corner-of-the-moulin-de-la-galette": "https://www.nga.gov/artworks/46542-corner-moulin-de-la-galette",
  "nga-madonna-and-child-giotto": "https://www.nga.gov/artworks/397-madonna-and-child",
  "nga-still-life-with-peacock-pie": "https://www.nga.gov/artworks/132271-still-life-peacock-pie",
  "nga-woman-feeding-a-parrot-with-a-page": "https://www.nga.gov/artworks/163917-woman-feeding-parrot-page",
  "nga-maria-teresa-de-borbon-y-vallabriga": "https://www.nga.gov/artworks/52267-maria-teresa-de-borbon-y-vallabriga-later-condesa-de-chinchon",
  "nga-masked-ball-at-the-opera": "https://www.nga.gov/artworks/61246-masked-ball-opera",
  "nga-woman-viewed-from-behind": "https://www.nga.gov/artworks/66409-woman-viewed-behind-visit-museum",
  "nga-bath-of-venus": "https://www.nga.gov/artworks/12200-bath-venus",
  "nga-neapolitan-fisherboy": "https://www.nga.gov/artworks/12187-neapolitan-fisherboy-pecheur-napolitain-la-coquille",
  "nga-woman-in-a-striped-dress": "https://www.nga.gov/artworks/61388-woman-striped-dress",
  "nga-veiled-bust": "https://www.nga.gov/artworks/176446-veiled-bust-veiled-nun",
  "nga-bartolome-sureda-y-miserol": "https://www.nga.gov/artworks/985-bartolome-sureda-y-miserol",
  "nga-american-landscape": "https://www.nga.gov/artworks/230998-american-landscape",
  "nga-girl-with-a-watering-can": "https://www.nga.gov/artworks/46681-girl-watering-can",
  "nga-head-of-a-woman": "https://www.nga.gov/artworks/46716-head-woman",
  "nga-two-girls-under-an-umbrella": "https://www.nga.gov/artworks/76206-two-girls-under-umbrella",
  "nga-profile-portrait-of-a-lady": "https://www.nga.gov/artworks/25-profile-portrait-lady",
  "nga-evocation-of-roussel": "https://www.nga.gov/artworks/46678-evocation-roussel",
  "nga-weasels-at-play": "https://www.nga.gov/artworks/121096-weasels-play",
  "nga-yellow-curtain": "https://www.nga.gov/artworks/52239-yellow-curtain",
  "nga-baby": "https://www.nga.gov/artworks/56662-baby-cradle",
  "mona-lisa":
    "https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg",
  "la-grande-odalisque":
    "https://commons.wikimedia.org/wiki/File:La_grande_odalisque_-_Jean-Auguste_Dominique_Ingres_-_Mus%C3%A9e_du_Louvre_Peintures_RF_1158.jpg",
  "venus-de-milo":
    "https://commons.wikimedia.org/wiki/File:V%C3%A9nus_de_Milo_-_Mus%C3%A9e_du_Louvre_AGER_LL_299_;_N_527_;_Ma_399.jpg",
  "winged-victory": "https://commons.wikimedia.org/wiki/File:Nike_of_Samothrace,_Paris,_Louvre.jpg",
  "liberty-leading-the-people":
    "https://commons.wikimedia.org/wiki/File:La_Libert%C3%A9_guidant_le_peuple_-_Eug%C3%A8ne_Delacroix_-_Mus%C3%A9e_du_Louvre_Peintures_RF_129_-_apr%C3%A8s_restauration_2024.jpg",
  "raft-of-the-medusa":
    "https://commons.wikimedia.org/wiki/File:Le_Radeau_de_la_M%C3%A9duse_-_Th%C3%A9odore_G%C3%A9ricault_-_Mus%C3%A9e_du_Louvre_Peintures_INV_4884_;_C_51.jpg",
  "death-of-sardanapalus":
    "https://commons.wikimedia.org/wiki/File:La_Mort_de_Sardanapale_-_Eug%C3%A8ne_Delacroix_-_Mus%C3%A9e_du_Louvre_Peintures_RF_2346.jpg",
  "virgin-of-the-rocks":
    "https://commons.wikimedia.org/wiki/File:Leonardo_Da_Vinci_-_Vergine_delle_Rocce_(Louvre).jpg",
  "virgin-and-child-with-saint-anne":
    "https://commons.wikimedia.org/wiki/File:The_Virgin_and_Child_with_Saint_Anne_by_Leonardo_da_Vinci,_Louvre.jpg",
  "wedding-feast-at-cana":
    "https://commons.wikimedia.org/wiki/File:Les_Noces_de_Cana_-_Paolo_Veronese_-_Mus%C3%A9e_du_Louvre_Peintures_INV_142_;_MR_384.jpg",
  "portrait-of-baldassare-castiglione":
    "https://commons.wikimedia.org/wiki/File:Baldassare_Castiglione,_by_Raffaello_Sanzio,_from_C2RMF_retouched.jpg",
  "coronation-of-napoleon":
    "https://commons.wikimedia.org/wiki/File:Le_Sacre_de_Napol%C3%A9on_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3699_;_MR_1437.jpg",
  "oath-of-the-horatii":
    "https://commons.wikimedia.org/wiki/File:Le_Serment_des_Horaces_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3692_;_MR_1432.jpg",
  "death-of-the-virgin":
    "https://commons.wikimedia.org/wiki/File:La_Mort_de_la_Vierge_-_Le_Caravage_-_Mus%C3%A9e_du_Louvre_Peintures_INV_54.jpg",
  "woman-with-a-mirror":
    "https://commons.wikimedia.org/wiki/File:Portrait_d%27une_Femme_%C3%A0_sa_Toilette,_by_Titian,_from_C2RMF.jpg",
  "intervention-of-the-sabine-women":
    "https://commons.wikimedia.org/wiki/File:The_Intervention_of_the_Sabine_Women_-_David_(Louvre_INV_3691).jpg",
  "lady-of-auxerre":
    "https://commons.wikimedia.org/wiki/File:Dame_d%27Auxerre_-_Mus%C3%A9e_du_Louvre_AGER_MND_847_;_Ma_3098.jpg",
  "rampin-head": "https://commons.wikimedia.org/wiki/File:Rampin_rider_Louvre_Ma3104.jpg",
  "kore-of-samos-hera-of-samos":
    "https://commons.wikimedia.org/wiki/File:H%C3%A9ra_de_Samos_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_grecques_Ma_686.jpg",
  "plaque-of-the-ergastines-parthenon-frieze":
    "https://commons.wikimedia.org/wiki/File:Plaque_des_Ergastines_-_Mus%C3%A9e_du_Louvre_AGER_MR_825_;_N_1700_;_N_1279_;_Ma_738.jpg",
  "head-from-keros-cycladic-idol":
    "https://commons.wikimedia.org/wiki/File:T%C3%AAte_de_figurine_f%C3%A9minine_-_Mus%C3%A9e_du_Louvre_AGER_MNB_509_;_Ma_2709.jpg",
  "la-belle-ferronniere":
    "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Woman_-_Leonardo_da_Vinci_-_Louvre_INV_778.jpg",
  "pastoral-concert":
    "https://commons.wikimedia.org/wiki/File:Le_Concert_champ%C3%AAtre,_by_Titian,_from_C2RMF.jpg",
  "borghese-gladiator":
    "https://commons.wikimedia.org/wiki/File:Borghese_Gladiator_Louvre_Ma_527_n1.jpg",
  "sleeping-hermaphroditus":
    "https://commons.wikimedia.org/wiki/File:Borghese_Hermaphroditus_Louvre_Ma231.jpg",
  "sarcophagus-of-the-spouses":
    "https://commons.wikimedia.org/wiki/File:Sarcophage_des_%C3%A9poux_-_Mus%C3%A9e_du_Louvre_AGER_Cp_5194.1_-_photo_3.jpg",
  "frieze-of-archers":
    "https://commons.wikimedia.org/wiki/File:Archers_frieze_Louvre_AOD488.jpg",
  "capital-from-the-apadana-of-darius-i-susa":
    "https://commons.wikimedia.org/wiki/File:Chapiteau_d%27une_colonne_de_l%27apadana_du_Palais_de_Darius_Ier_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AOD_1.jpg",
  "mesha-stele":
    "https://commons.wikimedia.org/wiki/File:Mesha_stele_%28Louvre%2C_AO_5066%29.jpg",
  "baal-with-thunderbolt-stele":
    "https://commons.wikimedia.org/wiki/File:St%C3%A8le_de_Baal_au_foudre_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_15775.jpg",
  "diana-of-versailles":
    "https://commons.wikimedia.org/wiki/File:Diane_de_Versailles_-_Mus%C3%A9e_du_Louvre_AGER_Ma_589.jpg",
  "victory-stele-of-naram-sin":
    "https://commons.wikimedia.org/wiki/File:St%C3%A8le_de_Naram-Sin_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_SB_4_%3B_AS_6065.jpg",
  "winged-human-headed-bull-lamassu":
    "https://commons.wikimedia.org/wiki/File:Lamassu_(Winged_Bull)_of_Throne_Room_of_Palace_of_Sargon_II,_Khorsabad,_Assyria_(27681700183).jpg",
  "statue-of-ebih-il":
    "https://commons.wikimedia.org/wiki/File:Ebih-ii_en_priere.jpg",
  "stele-of-the-vultures":
    "https://commons.wikimedia.org/wiki/File:Limestone_Victory_Stele_of_King_Eannatum_of_Lagash_%28Stele_of_the_Vultures%29%2C_c._2450_BC_%2828185888002%29.jpg",
  "gudea-with-the-flowing-vase":
    "https://commons.wikimedia.org/wiki/File:Gudea%2C_prince_de_Lagash%2C_au_vase_jaillissant_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_22126.jpg",
  "law-code-of-hammurabi":
    "https://commons.wikimedia.org/wiki/File:P1050763_Louvre_code_Hammurabi_face_rwk-black.jpg",
  "great-sphinx-of-tanis":
    "https://commons.wikimedia.org/wiki/File:Grand_sphinx_de_Tanis_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_N_23_%3B_A_23_%3B_Salt_3837.jpg",
  "gebel-el-arak-knife":
    "https://commons.wikimedia.org/wiki/File:Couteau_de_Gebel_el-Arak_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_11517_-_recto_verso.jpg",
  "seated-scribe":
    "https://commons.wikimedia.org/wiki/File:Le_Scribe_accroupi_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_3023.jpg",
  "colossal-bust-of-akhenaten":
    "https://commons.wikimedia.org/wiki/File:Am%C3%A9nophis_IV-Akh%C3%A9naton_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_27112_-_photo_2.jpg",
  "statue-of-karomama":
    "https://commons.wikimedia.org/wiki/File:Karomama_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_N_500_%3B_CC_243.jpg",
  "mastaba-chapel-of-akhethetep":
    "https://commons.wikimedia.org/wiki/File:Chapelle_du_mastaba_d%27Akheth%C3%A9tep_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_10958_A.jpg",
  "antaios-krater":
    "https://commons.wikimedia.org/wiki/File:Crat%C3%A8re_d%27Ant%C3%A9e_-_Mus%C3%A9e_du_Louvre_AGER_CA_6682_bis_%3B_CA_6682_%3B_Cp_674.c_%3B_Cp_748_-_photo_2.jpg",
  "head-of-djedefre":
    "https://commons.wikimedia.org/wiki/File:T%C3%AAte_de_Djedefr%C3%AA_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_12626.jpg",
  "stele-of-the-serpent-king-djet":
    "https://commons.wikimedia.org/wiki/File:St%C3%A8le_du_roi_Serpent_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%89gyptiennes_E_11007_-_photo_2.jpg",
  "stele-of-nefertiabet":
    "https://commons.wikimedia.org/wiki/File:Princess_Nefertiabet_before_her_meal-E_15591-IMG_9645-gradient.jpg",
  "mummy-portrait-known-as-leuropeenne":
    "https://commons.wikimedia.org/wiki/File:Antino%C3%A9%2C_ritratto_di_donna_detta_l%27europea%2C_150-200_ca..jpg",
  "triad-of-osorkon":
    "https://commons.wikimedia.org/wiki/File:Horus_family-Louvre-E6204.jpg",
  "dendera-zodiac":
    "https://commons.wikimedia.org/wiki/File:Zodiaque_de_Dend%C3%A9ra_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_Egyptiennes_D_38_%3B_E_13482.jpg",
  "barberini-ivory-the-emperor-triumphant":
    "https://commons.wikimedia.org/wiki/File:Ivoire_Barberini_-_Mus%C3%A9e_du_Louvre_Objets_d%27art_OA_9063_%3B_MND_211.jpg",
  "harbaville-triptych":
    "https://commons.wikimedia.org/wiki/File:Triptych_Harbaville_Louvre_OA3247_recto.jpg",
  "pyxis-of-al-mughira":
    "https://commons.wikimedia.org/wiki/File:Pyxid_Al_Mughira_OA_4068.jpg",
  "lion-of-monzon":
    "https://commons.wikimedia.org/wiki/File:Lion_de_Monz%C3%B3n_-_Mus%C3%A9e_du_Louvre_Arts_de_l%27Islam_OA_7883.jpg",
  "panel-with-a-poetic-contest":
    "https://commons.wikimedia.org/wiki/File:Entertainment_garden_Louvre_OA3340.jpg",
  "christ-and-abbot-mena":
    "https://commons.wikimedia.org/wiki/File:Kristus_a_svat%C3%BD_Menas.jpg",
  "basin-known-as-the-baptistere-de-saint-louis":
    "https://commons.wikimedia.org/wiki/File:Baptist%C3%A8re_de_Saint_Louis_-_Mus%C3%A9e_du_Louvre_Arts_de_l%27Islam_LP_16.jpg",
  "mantes-carpet":
    "https://commons.wikimedia.org/wiki/File:Mantes_carpet_Louvre_OA6610_n01.jpg",
  "saint-mary-magdalene":
    "https://commons.wikimedia.org/wiki/File:Sainte_Marie_Madeleine_-_Gregor_Erhart_-_Mus%C3%A9e_du_Louvre_Sculptures_RF_1338.jpg",
  "tomb-of-philippe-pot":
    "https://commons.wikimedia.org/wiki/File:Tomb_of_Philippe_Pot%2C_Right_Side_-_Louvre%2C_Room_10.jpg",
  "dying-slave":
    "https://commons.wikimedia.org/wiki/File:Dying_slave_Louvre_MR_1590%2C_Louvre.jpg",
  "rebellious-slave":
    "https://commons.wikimedia.org/wiki/File:%27Rebellious_Slave%27_Michelangelo_JBU81.jpg",
  "psyche-revived-by-cupids-kiss":
    "https://commons.wikimedia.org/wiki/File:0_Psych%C3%A9_ranim%C3%A9e_par_le_baiser_de_l%27Amour_-_Canova_-_Louvre_1.JPG",
  "nymph-of-fontainebleau":
    "https://commons.wikimedia.org/wiki/File:La_Nymphe_de_Fontainebleau_-_Benvenuto_Cellini_-_Mus%C3%A9e_du_Louvre_Sculptures_MR_1706_%3B_N_15050.jpg",
  "horse-restrained-by-a-groom-marly-horse":
    "https://commons.wikimedia.org/wiki/File:Marly_horse_Louvre_MR1802.jpg",
  "lion-with-serpent":
    "https://commons.wikimedia.org/wiki/File:0_Lion_au_serpent-_A-L_Barye_-_LP_1184_-_Louvre.JPG",
  "diana":
    "https://commons.wikimedia.org/wiki/File:Diane_chasseresse_-_Jean-Antoine_Houdon_-_Mus%C3%A9e_du_Louvre_Sculptures_CC_204_%3B_N_15496.jpg",
  "milo-of-croton":
    "https://commons.wikimedia.org/wiki/File:Louvre_statue_DSC00917.jpg",
  "venus-and-the-three-graces-presenting-gifts-to-a-young-woman":
    "https://commons.wikimedia.org/wiki/File:V%C3%A9nus_et_les_trois_Gr%C3%A2ces_offrant_des_pr%C3%A9sents_%C3%A0_une_jeune_fille_-_Sandro_Botticelli_-_Mus%C3%A9e_du_Louvre_Peintures_RF_321.jpg",
  "coronation-of-the-virgin":
    "https://commons.wikimedia.org/wiki/File:Le_Couronnement_de_la_Vierge_-_Fra_Angelico_-_Mus%C3%A9e_du_Louvre_Peintures_INV_314_%3B_MR_220.jpg",
  "maesta-virgin-and-child-in-majesty-with-six-angels":
    "https://commons.wikimedia.org/wiki/File:La_Vierge_et_l%27Enfant_en_majest%C3%A9_entour%C3%A9s_de_six_anges_-_Cimabue_-_Mus%C3%A9e_du_Louvre_Peintures_INV_254_%3B_MR_159.jpg",
  "battle-of-san-romano":
    "https://commons.wikimedia.org/wiki/File:Paolo_Uccello_%E2%80%94_The_Decisive_Attack_of_Micheletto_Attendolo_at_San_Romano.jpg",
  "virgin-of-chancellor-rolin":
    "https://commons.wikimedia.org/wiki/File:The_Virgin_with_Chancellor_Rolin_by_Jan_van_Eyck_%28Louvre%29.webp",
  "lacemaker":
    "https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_The_lacemaker_%28c.1669-1671%29.jpg",
  "bathsheba-at-her-bath":
    "https://commons.wikimedia.org/wiki/File:Bethsab%C3%A9e_au_bain_tenant_la_lettre_du_roi_David_-_Rembrandt_-_Mus%C3%A9e_du_Louvre_Peintures_MI_957.jpg",
  "disembarkation-of-marie-de-medici-at-marseilles":
    "https://commons.wikimedia.org/wiki/File:Le_D%C3%A9barquement_de_la_reine_%C3%A0_Marseille%2C_le_3_novembre_1600_-_Pierre_Paul_Rubens_-_Mus%C3%A9e_du_Louvre_Peintures_INV_1774_%3B_MR_965.jpg",
  "gabrielle-destrees-and-one-of-her-sisters":
    "https://commons.wikimedia.org/wiki/File:Gabrielle_d%27Estr%C3%A9es_et_une_de_ses_s%C5%93urs_-_Mus%C3%A9e_du_Louvre_Peintures_RF_1937_1.jpg",
  "arcadian-shepherds-et-in-arcadia-ego":
    "https://commons.wikimedia.org/wiki/File:Les_Bergers_d%27Arcadie_-_Nicolas_Poussin_-_Mus%C3%A9e_du_Louvre_Peintures_INV_7300_%3B_MR_2339.jpg",
  "pieta-of-villeneuve-les-avignon":
    "https://commons.wikimedia.org/wiki/File:F0082_Louvre_Pieta%CC%80_de_Villeneuve-le%CC%80s-Avignon_RF_1569_rwk.jpg",
  "cheat-with-the-ace-of-diamonds":
    "https://commons.wikimedia.org/wiki/File:Le_Tricheur_%C3%A0_l%27as_de_carreau_-_Georges_de_La_Tour_-_Mus%C3%A9e_du_Louvre_Peintures_RF_1972_8.jpg",
  "pilgrimage-to-cythera":
    "https://commons.wikimedia.org/wiki/File:L%27Embarquement_pour_Cyth%C3%A8re%2C_by_Antoine_Watteau%2C_from_C2RMF_retouched.jpg",
  "louis-xiv":
    "https://commons.wikimedia.org/wiki/File:Portrait_of_Louis_XIV_of_France_in_Coronation_Robes_%28by_Hyacinthe_Rigaud%29_-_Louvre_Museum.jpg",
  "self-portrait-with-a-thistle":
    "https://commons.wikimedia.org/wiki/File:Portrait_de_l%27artiste_tenant_un_chardon_-_Albrecht_D%C3%BCrer_-_Mus%C3%A9e_du_Louvre_Peintures_RF_2382.jpg",
  "sugers-eagle":
    "https://commons.wikimedia.org/wiki/File:Aigle_de_Suger_-_Mus%C3%A9e_du_Louvre_Objets_d%27art_MR_422.jpg",
  "eleanor-of-aquitaines-vase":
    "https://commons.wikimedia.org/wiki/File:Vase_d%27Ali%C3%A9nor_-_Mus%C3%A9e_du_Louvre_Objets_d%27Art_MR_340.jpg",
  "regent-diamond":
    "https://commons.wikimedia.org/wiki/File:Le_R%C3%A9gent_-_Joseph_Cope_-_Mus%C3%A9e_du_Louvre_Objets_d%27art_MV_1017.jpg",
  "sceptre-of-charles-v":
    "https://commons.wikimedia.org/wiki/File:Sceptre_de_Charles_V_-_Martin-Guillaume_Biennais_-_Mus%C3%A9e_du_Louvre_Objets_d%27art_MS_83.jpg",
  "hunts-of-maximilian-december":
    "https://commons.wikimedia.org/wiki/File:Le_mois_de_d%C3%A9cembre_ou_Le_signe_du_capricorne_ou_La_chasse_au_sanglier,_de_la_tenture_dite_des_Chasses_de_Maximilien_-_Mus%C3%A9e_du_Louvre_Objets_d%27Art_OA_7323.jpg",
  "crown-of-louis-xv":
    "https://commons.wikimedia.org/wiki/File:Crown_of_Louis_XV_(after_Claude_Ronde),_1722,_at_the_Louvre,_Paris.jpg",
  "canopy-of-charles-vii":
    "https://commons.wikimedia.org/wiki/File:Dais_de_Charles_VII_-_Mus%C3%A9e_du_Louvre_Objets_d%27art_OA_12281.jpg",
  "jewel-coffer-of-louis-xiv":
    "https://commons.wikimedia.org/wiki/File:Coffre_des_pierreries_de_Louis_XIV_-_Mus%C3%A9e_du_Louvre_Objets_d%27arts_MS_159.jpg",
  "boscoreale-treasure-skeleton-cup":
    "https://archive.org/details/letresordeboscor00hero/page/n312/mode/2up",
  "palissy-basin-with-rustic-figulines": "https://collections.louvre.fr/en/ark:/53355/cl010116968",
  // Van Gogh Museum: the museum's own images of these public-domain paintings (iiif.micr.io, 1800 px wide,
  // recompressed only), credited as each record asks; the entry is the work's vangoghmuseum.nl record.
  "vgm-the-bedroom": "https://www.vangoghmuseum.nl/en/collection/s0047V1962",
  "vgm-the-potato-eaters": "https://www.vangoghmuseum.nl/en/collection/s0005V1962",
  "vgm-sunflowers": "https://www.vangoghmuseum.nl/en/collection/s0031V1962",
  "vgm-almond-blossom": "https://www.vangoghmuseum.nl/en/collection/s0176V1962",
  "vgm-self-portrait-with-grey-felt-hat": "https://www.vangoghmuseum.nl/en/collection/s0016V1962",
  "vgm-the-yellow-house": "https://www.vangoghmuseum.nl/en/collection/s0032V1962",
  "vgm-gauguins-chair": "https://www.vangoghmuseum.nl/en/collection/s0048V1962",
  "vgm-irises": "https://www.vangoghmuseum.nl/en/collection/s0050V1962",
  "vgm-wheatfield-under-thunderclouds": "https://www.vangoghmuseum.nl/en/collection/s0106V1962",
  "vgm-skull-of-a-skeleton-with-burning": "https://www.vangoghmuseum.nl/en/collection/s0083V1962",
  "vgm-congregation-leaving-the-reformed-church": "https://www.vangoghmuseum.nl/en/collection/s0003V1962",
  "vgm-still-life-with-bible": "https://www.vangoghmuseum.nl/en/collection/s0008V1962",
  "vgm-shoes": "https://www.vangoghmuseum.nl/en/collection/s0011V1962",
  "vgm-the-harvest": "https://www.vangoghmuseum.nl/en/collection/s0030V1962",
  "vgm-portrait-of-camille-roulin": "https://www.vangoghmuseum.nl/en/collection/s0166V1962",
  "vgm-self-portrait-as-a-painter": "https://www.vangoghmuseum.nl/en/collection/s0022V1962",
  "vgm-in-the-cafe-agostina-segatori": "https://www.vangoghmuseum.nl/en/collection/s0017V1962",
  "vgm-the-zouave": "https://www.vangoghmuseum.nl/en/collection/s0067V1962",
  "vgm-courtesan-after-eisen": "https://www.vangoghmuseum.nl/en/collection/s0116V1962",
  "vgm-giant-peacock-moth": "https://www.vangoghmuseum.nl/en/collection/s0189V1962",
  "vgm-pieta-after-delacroix": "https://www.vangoghmuseum.nl/en/collection/s0168V1962",
  "vgm-view-from-theos-apartment": "https://www.vangoghmuseum.nl/en/collection/s0057V1962",
  "vgm-garden-of-the-asylum": "https://www.vangoghmuseum.nl/en/collection/s0196V1962",
  "vgm-daubignys-garden": "https://www.vangoghmuseum.nl/en/collection/s0104V1962",
  "vgm-ears-of-wheat": "https://www.vangoghmuseum.nl/en/collection/s0088V1962",
  "vgm-landscape-at-twilight": "https://www.vangoghmuseum.nl/en/collection/s0107V1962",
  "vgm-self-portrait-with-portrait-of-bernard": "https://www.vangoghmuseum.nl/en/collection/s0224V1962",
  "vgm-vincent-van-gogh-painting-sunflowers": "https://www.vangoghmuseum.nl/en/collection/s0225V1962",
  "vgm-avenue-of-poplars-in-autumn": "https://www.vangoghmuseum.nl/en/collection/s0141M1977",
  "vgm-fishing-boats-on-the-beach": "https://www.vangoghmuseum.nl/en/collection/s0028V1962",
  "vgm-the-old-church-tower-at-nuenen": "https://www.vangoghmuseum.nl/en/collection/s0002V1962",
  "vgm-the-langlois-bridge": "https://www.vangoghmuseum.nl/en/collection/s0027V1962",
  "vgm-view-of-arles-with-irises": "https://www.vangoghmuseum.nl/en/collection/s0037V1962",
  "vgm-self-portrait-or-portrait-of-theo-van": "https://www.vangoghmuseum.nl/en/collection/s0157V1962",
  "vgm-evening-after-millet": "https://www.vangoghmuseum.nl/en/collection/s0174V1962",
  "vgm-flowering-plum-orchard-after-hiroshige": "https://www.vangoghmuseum.nl/en/collection/s0115V1962",
  "vgm-farm-with-stacks-of-peat": "https://www.vangoghmuseum.nl/en/collection/s0130V1962",
  "vgm-self-portrait-with-portrait-of-gauguin": "https://www.vangoghmuseum.nl/en/collection/s0206V1962",
  "vgm-portrait-of-vincent-van-gogh": "https://www.vangoghmuseum.nl/en/collection/s0273V1962",
  "vgm-wheatfield-with-crows": "https://www.vangoghmuseum.nl/en/collection/s0149V1962",
  "vgm-tree-roots": "https://www.vangoghmuseum.nl/en/collection/s0195V1962",
};
