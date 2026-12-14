// Where each artwork photo in public/images/ comes from: its Wikimedia
// Commons file page, where the author and licence can be checked. Paintings
// are faithful public-domain reproductions, except The Virgin and Child with
// Saint Anne and The Intervention of the Sabine Women, CC0 photos (Wilfredor,
// 2024); the sculpture photos are CC0.
// Files were downloaded at about 2000 px on the long edge and only resized
// or recompressed to stay light on phones (no crops, no filters).
//
// The credit shown on the site comes from the content JSON
// (artwork.imageCredit); the About page links each photo to this page.

export const IMAGE_SOURCE: Record<string, string> = {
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
};
