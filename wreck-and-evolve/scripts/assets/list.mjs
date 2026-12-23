// What we take from Poly Haven (CC0). id in the game: [model, triangles, texture px, only nodes matching]
export const MODELS = {
  // 1 bedroom
  block: ['baseball_01', 500, 256], crayon: ['lightbulb_01', 700, 256], duckling: ['rubber_duck_toy', 900, 512], sock: ['rubber_boots', 1400, 512, '_dirt'], mug: ['jug_01', 900, 512], robot: ['alarm_clock_01', 2200, 512], books: ['book_encyclopedia_set_01', 1800, 512], piggy: ['treasure_chest', 1800, 512], lamp: ['desk_lamp_arm_01', 2600, 512], chair: ['painted_wooden_chair_01', 724, 512], dollhouse: ['Television_01', 1600, 512], nightstand: ['painted_wooden_nightstand', 470, 512], wardrobe: ['GothicCabinet_01', 4500, 1024],
  // 2 backyard
  gnome: ['garden_gnome', 1500, 512], flamingo: ['football', 700, 256, '_inflated'], pot: ['potted_plant_04', 1400, 512], chicken: ['croissant', 700, 256], wateringcan: ['watering_can_metal_01', 1500, 512], birdhouse: ['wooden_bucket_01', 1200, 512], bbq: ['propane_tank', 1500, 512], lawnchair: ['plastic_monobloc_chair_01', 1600, 512], pumpkin: ['wine_barrel_01', 2300, 512], doghouse: ['wooden_picnic_table', 2200, 512],
  // 3 suburbs
  cone: ['WetFloorSign_01', 228, 256], mailbox: ['utility_box_01', 900, 512], trash: ['metal_trash_can', 1500, 512, '^metal_trash_can(?!_rust|_lid)'], hydrant: ['fire_hydrant', 1500, 512, '_aged'], cow: ['bull_head', 2600, 512], streetlamp: ['street_lamp_01', 2400, 512], car: ['covered_car', 3000, 1024], watertower: ['scandinavian_masonry_heater', 3500, 1024],
  // 4 downtown
  meter: ['power_box_01', 1200, 256], pigeon: ['street_rat', 1600, 512], phonebooth: ['korean_public_payphone_01', 7000, 512], newsstand: ['CashRegister_01', 3000, 512], hotdog: ['boombox', 2600, 512], donutshop: ['strawberry_chocolate_cake', 4000, 1024],
  // 5 industrial
  crate: ['wooden_crate_01', 900, 512], barrel: ['Barrel_01', 1000, 512], pallet: ['cement_bag', 500, 512], forklift: ['portable_generator', 5000, 512], pipes: ['old_tyre', 900, 512], crane: ['drill_press_01', 4500, 1024],
  // 6 desert
  cactus: ['potted_plant_02', 2600, 512], skull: ['marble_bust_01', 1700, 512], tumbleweed: ['dry_branches_medium_01', 1600, 512, '_b$'], bigcactus: ['quiver_tree_02', 5000, 1024], rv: ['old_military_compressor', 6000, 1024], ufo: ['rusted_wheel_rim_01', 2000, 512], dino: ['bronze_shark_statue', 2200, 512], gasstation: ['metal_jerrycan', 2200, 512], bigtoaster: ['vintage_microwave', 2800, 1024],
  // 7 neon
  holocone: ['spray_paint_bottles_02', 1200, 512, '02$'], robodog: ['classic_laptop', 2200, 512], noodles: ['brass_pot_01', 1000, 512], arcade: ['television_02', 2600, 512], speaker: ['cassette_player', 2600, 512], catsign: ['concrete_cat_statue', 2200, 512],
  // 8 frozen
  penguin: ['life_jacket', 1700, 512], sled: ['old_military_crate', 1500, 512, '_a$'], fridge: ['metal_tool_chest', 2200, 512], mammoth: ['carved_wooden_elephant', 1800, 512], icecastle: ['dutch_ship_medium', 9000, 512], giantcone: ['lateral_sea_marker', 3500, 1024],
  // 9 volcano
  tiki: ['wooden_lantern_01', 1300, 512], coconut: ['food_kiwi_01', 700, 256], crab: ['lambis_shell', 1200, 512], lavalamp: ['Lantern_01', 2200, 512], moai: ['gothic_statue', 4200, 512], banana: ['bananas', 1800, 512, 'bunch'], trex: ['bronze_whale_statue', 2200, 512],
  // 10 orbital
  o2: ['korean_fire_extinguisher_01', 1400, 512], spacecow: ['modified_thermos', 1200, 512], alienplant: ['moon_rock_01', 900, 512, 'LOD0'], satellite: ['vintage_spacecraft_instrument', 2600, 512], rover: ['industrial_storage_cart', 5000, 512], cabinet: ['modern_wooden_cabinet', 2400, 512], cheese: ['CheeseBox_01', 884, 512], dish: ['portable_searchlight', 3200, 512],
  // everywhere
  medkit: ['medical_box', 900, 256], goat: ['horse_statue_01', 2600, 512], v_sofa: ['sofa_03', 5000, 1024], v_stove: ['electric_stove', 5000, 1024], v_coffee: ['CoffeeCart_01', 5000, 1024],
  // ministry staff and bosses
  x_toolbox: ['metal_toolbox', 1600, 512], x_desk: ['metal_office_desk', 1800, 512], x_fan: ['ceiling_fan', 2000, 512], x_cart: ['tool_cart', 2400, 512], b_chair: ['BarberShopChair_01', 5000, 1024], b_stove: ['barrel_stove', 4000, 1024], b_welder: ['portable_welding_cart', 5000, 1024], b_clock: ['vintage_grandfather_clock_01', 4000, 1024], b_drill: ['old_drill_press', 5000, 1024],
};
/** Bakes many surfaces into one array texture: [name, source, tint-friendly]. The order is the layer index. */
export const SURF = ['white_plaster_02', 'oak_veneer_01', 'dark_wooden_planks', 'raw_plank_wall', 'green_metal_rust', 'blue_metal_plate', 'rusty_metal_02', 'corrugated_iron', 'red_brick_03', 'brown_brick_02', 'concrete_wall_006', 'clay_roof_tiles_02', 'rough_linen', 'brown_leather', 'concrete_tile_facade', 'large_sandstone_blocks_01', 'marble_01', 'snow_02', 'bark_brown_02', 'rock_face_03', 'grey_roof_tiles_02', 'thatch_roof_angled', 'metal_plate', 'container_side'];
/** Floors: [main, second (roads, dirt, paths)] at 1k. */
export const FLOORS = { bedroom: ['old_wooden_floor_02', 'dirty_carpet'], backyard: ['leafy_grass', 'brown_mud_leaves_01'], suburbs: ['aerial_grass_rock', 'asphalt_02'], downtown: ['concrete_pavers_02', 'asphalt_04'], industrial: ['concrete_floor_worn_001', 'gravel_ground_01'], desert: ['dry_ground_01', 'red_sand'], neon: ['worn_asphalt', 'patterned_concrete_pavers'], frozen: ['snow_02', 'snow_field_aerial'], volcano: ['burned_ground_01', 'rock_boulder_cracked'], orbital: ['moon_dusted_01', 'moon_03'] };
export const SKIES = { bedroom: 'wooden_lounge', backyard: 'suburban_garden', suburbs: 'stuttgart_suburbs', downtown: 'potsdamer_platz', industrial: 'industrial_sunset_02', desert: 'goegap', neon: 'shanghai_bund', frozen: 'snowy_park_01', volcano: 'the_sky_is_on_fire', orbital: 'moon_lab', garage: 'autoshop_01' };
