
// Mock Data
const inventoryData = [
  { id: 'mat_a4_white', nameKey: 'mat_a4_white', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_a4_colored', nameKey: 'mat_a4_colored', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_a3_white', nameKey: 'mat_a3_white', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_a3_colored', nameKey: 'mat_a3_colored', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_cardstock', nameKey: 'mat_cardstock', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_tracing_paper', nameKey: 'mat_tracing_paper', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_printing_paper', nameKey: 'mat_printing_paper', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_huge_sketchbook', nameKey: 'mat_huge_sketchbook', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_small_sketchbook', nameKey: 'mat_small_sketchbook', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_calligraphy_notebook', nameKey: 'mat_calligraphy_notebook', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_colored_sketchbook', nameKey: 'mat_colored_sketchbook', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_notebooks', nameKey: 'mat_notebooks', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_pencils', nameKey: 'mat_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_colored_pencils', nameKey: 'mat_colored_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_ballpoint_pens', nameKey: 'mat_ballpoint_pens', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_felt_tip_pens', nameKey: 'mat_felt_tip_pens', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_whiteboard_markers', nameKey: 'mat_whiteboard_markers', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_permanent_markers', nameKey: 'mat_permanent_markers', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_highlighters', nameKey: 'mat_highlighters', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_wood_color_pencils', nameKey: 'mat_wood_color_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_watercolor_pencils', nameKey: 'mat_watercolor_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_pastel_pencils', nameKey: 'mat_pastel_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_charcoal_pencils', nameKey: 'mat_charcoal_pencils', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_water_spray_pens', nameKey: 'mat_water_spray_pens', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_standard_eraser', nameKey: 'mat_standard_eraser', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_precision_eraser', nameKey: 'mat_precision_eraser', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_standard_sharpener', nameKey: 'mat_standard_sharpener', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_electric_sharpener', nameKey: 'mat_electric_sharpener', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_long_ruler', nameKey: 'mat_long_ruler', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_short_ruler', nameKey: 'mat_short_ruler', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_protractor', nameKey: 'mat_protractor', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_compass', nameKey: 'mat_compass', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_geometry_set', nameKey: 'mat_geometry_set', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_digital_color_set', nameKey: 'mat_digital_color_set', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_chalk', nameKey: 'mat_chalk', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_sticky_notes', nameKey: 'mat_sticky_notes', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_plastic_sleeves', nameKey: 'mat_plastic_sleeves', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_file_folders', nameKey: 'mat_file_folders', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_paper_clips', nameKey: 'mat_paper_clips', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_staplers', nameKey: 'mat_staplers', categoryKey: 'cat_basic_stationery', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_child_scissors', nameKey: 'mat_child_scissors', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_adult_scissors', nameKey: 'mat_adult_scissors', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_pattern_scissors', nameKey: 'mat_pattern_scissors', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_liquid_glue', nameKey: 'mat_liquid_glue', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_glue_stick', nameKey: 'mat_glue_stick', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_glue_gun', nameKey: 'mat_glue_gun', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_clear_tape', nameKey: 'mat_clear_tape', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_colored_tape', nameKey: 'mat_colored_tape', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_double_sided_tape', nameKey: 'mat_double_sided_tape', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_masking_tape', nameKey: 'masking_tape', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_push_pins', nameKey: 'mat_push_pins', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_drawing_pins', nameKey: 'mat_drawing_pins', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_binder_clips', nameKey: 'mat_binder_clips', categoryKey: 'cat_cutting_gluing', quantity: 30, minStock: 5, unitKey: 'unit_pcs' },
  { id: 'mat_crayons', nameKey: 'mat_crayons', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_watercolors', nameKey: 'mat_watercolors', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_acrylic_paints', nameKey: 'mat_acrylic_paints', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_oil_pastels', nameKey: 'mat_oil_pastels', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_paintbrushes', nameKey: 'mat_paintbrushes', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_palettes', nameKey: 'mat_palettes', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_color_spray', nameKey: 'mat_color_spray', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_drawing_boards', nameKey: 'mat_drawing_boards', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_canvas_panels', nameKey: 'mat_canvas_panels', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_fine_liners', nameKey: 'mat_fine_liners', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_glass_paint', nameKey: 'mat_glass_paint', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_wood_paint', nameKey: 'mat_wood_paint', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_fabric_paint', nameKey: 'mat_fabric_paint', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_washable_paints', nameKey: 'mat_washable_paints', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_brush_cups', nameKey: 'mat_brush_cups', categoryKey: 'cat_arts_painting', quantity: 20, minStock: 5, unitKey: 'unit_set' },
  { id: 'mat_cork_sheets', nameKey: 'mat_cork_sheets', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_foam_sheets', nameKey: 'mat_foam_sheets', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_wrap_paper', nameKey: 'mat_wrap_paper', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_metallic_paper', nameKey: 'mat_metallic_paper', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_crepe_paper', nameKey: 'mat_crepe_paper', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_tissue_paper', nameKey: 'mat_tissue_paper', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_wooden_sticks', nameKey: 'mat_wooden_sticks', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_wooden_skewers', nameKey: 'mat_wooden_skewers', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_wool_yarn', nameKey: 'mat_wool_yarn', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_satin_ribbons', nameKey: 'mat_satin_ribbons', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_buttons', nameKey: 'mat_buttons', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_beads', nameKey: 'mat_beads', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_pearls', nameKey: 'mat_pearls', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_feathers', nameKey: 'mat_feathers', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_cotton_balls', nameKey: 'mat_cotton_balls', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_polyester_balls', nameKey: 'mat_polyester_balls', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_googly_eyes', nameKey: 'mat_googly_eyes', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_rubber_bands', nameKey: 'mat_rubber_bands', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_clay_molds', nameKey: 'mat_clay_molds', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_clay_fimo', nameKey: 'mat_clay_fimo', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_modeling_clay', nameKey: 'mat_modeling_clay', categoryKey: 'cat_handicrafts', quantity: 100, minStock: 20, unitKey: 'unit_pcs' },
  { id: 'mat_metal_rulers', nameKey: 'mat_metal_rulers', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_cutters', nameKey: 'mat_cutters', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_precision_scale', nameKey: 'mat_precision_scale', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_small_hammer', nameKey: 'mat_small_hammer', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_screwdriver_set', nameKey: 'mat_screwdriver_set', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_pliers', nameKey: 'mat_pliers', categoryKey: 'cat_measurement', quantity: 10, minStock: 2, unitKey: 'unit_pcs' },
  { id: 'mat_flashcards', nameKey: 'mat_flashcards', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_building_blocks', nameKey: 'mat_building_blocks', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_puzzles', nameKey: 'mat_puzzles', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_scientific_models', nameKey: 'mat_scientific_models', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_mini_whiteboard', nameKey: 'mat_mini_whiteboard', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_magnetic_letters', nameKey: 'mat_magnetic_letters', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_stem_kits', nameKey: 'mat_stem_kits', categoryKey: 'cat_educational', quantity: 15, minStock: 3, unitKey: 'unit_set' },
  { id: 'mat_cardboard_boxes', nameKey: 'mat_cardboard_boxes', categoryKey: 'cat_recycled', quantity: 200, minStock: 50, unitKey: 'unit_pcs' },
  { id: 'mat_paper_rolls', nameKey: 'mat_paper_rolls', categoryKey: 'cat_recycled', quantity: 200, minStock: 50, unitKey: 'unit_pcs' },
  { id: 'mat_bottle_caps', nameKey: 'mat_bottle_caps', categoryKey: 'cat_recycled', quantity: 200, minStock: 50, unitKey: 'unit_pcs' },
  { id: 'mat_plastic_cups', nameKey: 'mat_plastic_cups', categoryKey: 'cat_recycled', quantity: 200, minStock: 50, unitKey: 'unit_pcs' },
  { id: 'mat_old_magazines', nameKey: 'mat_old_magazines', categoryKey: 'cat_recycled', quantity: 200, minStock: 50, unitKey: 'unit_pcs' },
  { id: 'mat_aprons', nameKey: 'mat_aprons', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_gloves', nameKey: 'mat_gloves', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_paper_towels', nameKey: 'mat_paper_towels', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_wet_wipes', nameKey: 'mat_wet_wipes', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_hand_sanitizer', nameKey: 'mat_hand_sanitizer', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_trash_bags', nameKey: 'mat_trash_bags', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_table_cleaner', nameKey: 'mat_table_cleaner', categoryKey: 'cat_safety', quantity: 50, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_storage_boxes', nameKey: 'mat_storage_boxes', categoryKey: 'cat_storage', quantity: 100, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_small_drawers', nameKey: 'mat_small_drawers', categoryKey: 'cat_storage', quantity: 100, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_shelving_units', nameKey: 'mat_shelving_units', categoryKey: 'cat_storage', quantity: 100, minStock: 10, unitKey: 'unit_pcs' },
  { id: 'mat_label_stickers', nameKey: 'mat_label_stickers', categoryKey: 'cat_storage', quantity: 100, minStock: 10, unitKey: 'unit_pcs' },
];

// Individual Material Images (high-quality product photos)
const materialImages = {
  // Basic Stationery
  mat_a4_white: 'https://images.unsplash.com/photo-1586075010923-2dd4570c1600?auto=format&fit=crop&q=80&w=400',
  'HITE': 'https://images.unsplash.com/photo-1586075010923-2dd4570c1600?auto=format&fit=crop&q=80&w=400', // Added for user requested ID
  mat_a4_colored: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_a3_white: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=400',
  mat_a3_colored: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400',
  mat_cardstock: 'https://images.unsplash.com/photo-1585314062604-1a357de8b000?auto=format&fit=crop&q=80&w=400',
  mat_tracing_paper: 'https://images.unsplash.com/photo-1607706189992-eae578626c86?auto=format&fit=crop&q=80&w=400',
  mat_printing_paper: 'https://images.unsplash.com/photo-1568702846914-96b305d2ead1?auto=format&fit=crop&q=80&w=400',
  mat_huge_sketchbook: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
  mat_small_sketchbook: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400',
  mat_calligraphy_notebook: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=400',
  mat_colored_sketchbook: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?auto=format&fit=crop&q=80&w=400',
  mat_notebooks: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400',
  mat_pencils: 'https://images.unsplash.com/photo-1522111608460-19a7b6e7c997?auto=format&fit=crop&q=80&w=400',
  mat_colored_pencils: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=400',
  mat_ballpoint_pens: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=400',
  mat_felt_tip_pens: 'https://images.unsplash.com/photo-1581574919402-5b7d733224d6?auto=format&fit=crop&q=80&w=400',
  mat_whiteboard_markers: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
  mat_permanent_markers: 'https://images.unsplash.com/photo-1590736969596-2b5f25a3466a?auto=format&fit=crop&q=80&w=400',
  mat_highlighters: 'https://images.unsplash.com/photo-1582896911227-c966f6e53908?auto=format&fit=crop&q=80&w=400',
  mat_wood_color_pencils: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&q=80&w=400',
  mat_watercolor_pencils: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&q=80&w=400',
  mat_pastel_pencils: 'https://images.unsplash.com/photo-1595785648536-3f153a4eb4b9?auto=format&fit=crop&q=80&w=400',
  mat_charcoal_pencils: 'https://images.unsplash.com/photo-1580197924699-70f91cb50939?auto=format&fit=crop&q=80&w=400',
  mat_water_spray_pens: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=400',
  mat_standard_eraser: 'https://images.unsplash.com/photo-1564473185935-77ebfbefc8a2?auto=format&fit=crop&q=80&w=400',
  mat_precision_eraser: 'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?auto=format&fit=crop&q=80&w=400',
  mat_standard_sharpener: 'https://images.unsplash.com/photo-1586892478025-2b5472316f22?auto=format&fit=crop&q=80&w=400',
  mat_electric_sharpener: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&q=80&w=400',
  mat_long_ruler: 'https://images.unsplash.com/photo-1606166187734-a4cb74079037?auto=format&fit=crop&q=80&w=400',
  mat_short_ruler: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&q=80&w=400',
  mat_protractor: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400',
  mat_compass: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?auto=format&fit=crop&q=80&w=400',
  mat_geometry_set: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=400',
  mat_digital_color_set: 'https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?auto=format&fit=crop&q=80&w=400',
  mat_chalk: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=400',
  mat_sticky_notes: 'https://images.unsplash.com/photo-1572042990411-25dfed0e5ab3?auto=format&fit=crop&q=80&w=400',
  mat_plastic_sleeves: 'https://images.unsplash.com/photo-1568702846914-96b305d2ead1?auto=format&fit=crop&q=80&w=400',
  mat_file_folders: 'https://images.unsplash.com/photo-1568702846914-96b305d2ead1?auto=format&fit=crop&q=80&w=400',
  mat_paper_clips: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
  mat_staplers: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
  // Cutting & Gluing
  mat_child_scissors: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&q=80&w=400',
  mat_adult_scissors: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=400',
  mat_pattern_scissors: 'https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?auto=format&fit=crop&q=80&w=400',
  mat_liquid_glue: 'https://images.unsplash.com/photo-1611858247474-4e2a00be0c2e?auto=format&fit=crop&q=80&w=400',
  mat_glue_stick: 'https://images.unsplash.com/photo-1611858247474-4e2a00be0c2e?auto=format&fit=crop&q=80&w=400',
  mat_glue_gun: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_clear_tape: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&q=80&w=400',
  mat_colored_tape: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&q=80&w=400',
  mat_double_sided_tape: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&q=80&w=400',
  mat_masking_tape: 'https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&q=80&w=400',
  mat_push_pins: 'https://images.unsplash.com/photo-1586892478025-2b5472316f22?auto=format&fit=crop&q=80&w=400',
  mat_drawing_pins: 'https://images.unsplash.com/photo-1586892478025-2b5472316f22?auto=format&fit=crop&q=80&w=400',
  mat_binder_clips: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
  // Arts & Painting
  mat_crayons: 'https://images.unsplash.com/photo-1590736969596-2b5f25a3466a?auto=format&fit=crop&q=80&w=400',
  mat_watercolors: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
  mat_acrylic_paints: 'https://images.unsplash.com/photo-1579762593131-b8945254345c?auto=format&fit=crop&q=80&w=400',
  mat_oil_pastels: 'https://images.unsplash.com/photo-1597167877515-4e3c3c5c96f7?auto=format&fit=crop&q=80&w=400',
  mat_paintbrushes: 'https://images.unsplash.com/photo-1556107136-c8b16d62e6fb?auto=format&fit=crop&q=80&w=400',
  mat_palettes: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&q=80&w=400',
  mat_color_spray: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
  mat_drawing_boards: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400',
  mat_canvas_panels: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&q=80&w=400',
  mat_fine_liners: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=400',
  mat_glass_paint: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
  mat_wood_paint: 'https://images.unsplash.com/photo-1579762593131-b8945254345c?auto=format&fit=crop&q=80&w=400',
  mat_fabric_paint: 'https://images.unsplash.com/photo-1579762593131-b8945254345c?auto=format&fit=crop&q=80&w=400',
  mat_washable_paints: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
  mat_brush_cups: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&q=80&w=400',
  // Handicrafts
  mat_cork_sheets: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_foam_sheets: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_wrap_paper: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400',
  mat_metallic_paper: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400',
  mat_crepe_paper: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_tissue_paper: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_wooden_sticks: 'https://images.unsplash.com/photo-1516533775015-a3838414c3cb?auto=format&fit=crop&q=80&w=400',
  mat_wooden_skewers: 'https://images.unsplash.com/photo-1516533775015-a3838414c3cb?auto=format&fit=crop&q=80&w=400',
  mat_wool_yarn: 'https://images.unsplash.com/photo-1558618047-f4b9eb4c22ea?auto=format&fit=crop&q=80&w=400',
  mat_satin_ribbons: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400',
  mat_buttons: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_beads: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_pearls: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_feathers: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_cotton_balls: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_polyester_balls: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_googly_eyes: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_rubber_bands: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
  mat_clay_molds: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=400',
  mat_clay_fimo: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=400',
  mat_modeling_clay: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=400',
  // Measurement Tools
  mat_metal_rulers: 'https://images.unsplash.com/photo-1503661334076-47562c1d9978?auto=format&fit=crop&q=80&w=400',
  mat_cutters: 'https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?auto=format&fit=crop&q=80&w=400',
  mat_precision_scale: 'https://images.unsplash.com/photo-1503661334076-47562c1d9978?auto=format&fit=crop&q=80&w=400',
  mat_small_hammer: 'https://images.unsplash.com/photo-1586864387789-628af9feed72?auto=format&fit=crop&q=80&w=400',
  mat_screwdriver_set: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400',
  mat_pliers: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400',
  // Educational
  mat_flashcards: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  mat_building_blocks: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=400',
  mat_puzzles: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=400',
  mat_scientific_models: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  mat_mini_whiteboard: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  mat_magnetic_letters: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  mat_stem_kits: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=400',
  // Recycled Materials
  mat_cardboard_boxes: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  mat_paper_rolls: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  mat_bottle_caps: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  mat_plastic_cups: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  mat_old_magazines: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  // Safety & Cleaning
  mat_aprons: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_gloves: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_paper_towels: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_wet_wipes: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_hand_sanitizer: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_trash_bags: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  mat_table_cleaner: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  // Storage
  mat_storage_boxes: 'https://images.unsplash.com/photo-1594411623869-34086b971c26?auto=format&fit=crop&q=80&w=400',
  mat_small_drawers: 'https://images.unsplash.com/photo-1594411623869-34086b971c26?auto=format&fit=crop&q=80&w=400',
  mat_shelving_units: 'https://images.unsplash.com/photo-1594411623869-34086b971c26?auto=format&fit=crop&q=80&w=400',
  mat_label_stickers: 'https://images.unsplash.com/photo-1594411623869-34086b971c26?auto=format&fit=crop&q=80&w=400'
};

// Category Image Thumbnails (fallback)
const categoryThumbnails = {
  cat_basic_stationery: 'https://images.unsplash.com/photo-1586075010923-2dd45a940026?auto=format&fit=crop&q=80&w=400',
  cat_cutting_gluing: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=400',
  cat_arts_painting: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
  cat_handicrafts: 'https://images.unsplash.com/photo-1516533075015-a3838414c3cb?auto=format&fit=crop&q=80&w=400',
  cat_measurement: 'https://images.unsplash.com/photo-1503661334076-47562c1d9978?auto=format&fit=crop&q=80&w=400',
  cat_educational: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  cat_recycled: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
  cat_safety: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  cat_storage: 'https://images.unsplash.com/photo-1594411623869-34086b971c26?auto=format&fit=crop&q=80&w=400'
};

// State Management
const State = {
  lang: localStorage.getItem('app_lang') || 'en',
  currentUser: JSON.parse(localStorage.getItem('app_user')) || null,
  inventory: (JSON.parse(localStorage.getItem('app_inventory')) || inventoryData).map(item => ({
    ...item,
    // Fix: Respect saved thumbnail if it exists, otherwise fall back to defaults
    thumbnail: item.thumbnail || materialImages[item.id] || categoryThumbnails[item.categoryKey] || ''
  })),
  requests: (() => {
    const reqs = JSON.parse(localStorage.getItem('app_requests')) || [];
    // Migration: Ensure unique IDs
    const seen = new Set();
    reqs.forEach(r => {
      if (!r.id || seen.has(r.id)) {
        r.id = Date.now() + Math.floor(Math.random() * 10000);
      }
      seen.add(r.id);
    });
    return reqs;
  })()
};

// I18n Core
function getTranslation(key) {
  return translations[State.lang][key] || key;
}

function setLanguage(lang) {
  State.lang = lang;
  localStorage.setItem('app_lang', lang);
  applyLanguage();
  location.reload(); // Reload to apply all changes across the app
}

function applyLanguage() {
  document.documentElement.lang = State.lang;
  document.documentElement.dir = State.lang === 'ar' ? 'rtl' : 'ltr';

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'password' || el.type === 'email')) {
      el.placeholder = getTranslation(key);
    } else {
      el.innerText = getTranslation(key);
    }
  });
}

// Utils
const formatNumber = (num) => new Intl.NumberFormat(State.lang === 'ar' ? 'ar-EG' : 'en-US').format(num);

const getStatus = (qty, min) => {
  // New thresholds: Green (10+), Yellow (1-9), Red (0)
  if (qty === 0) return { label: getTranslation('out_of_stock'), class: 'out', icon: '⚠️' };
  if (qty < 10) return { label: getTranslation('low_stock'), class: 'low', icon: '⚡' };
  return { label: getTranslation('in_stock'), class: 'ok', icon: '✓' };
};

const getCategoryIcon = (cat) => {
  const icons = {
    cat_basic_stationery: 'fa-pen-fancy',
    cat_cutting_gluing: 'fa-cut',
    cat_arts_painting: 'fa-palette',
    cat_handicrafts: 'fa-hammer',
    cat_measurement: 'fa-ruler-combined',
    cat_educational: 'fa-book-open',
    cat_recycled: 'fa-recycle',
    cat_safety: 'fa-shield-heart',
    cat_storage: 'fa-box-open'
  };
  return icons[cat] || 'fa-cube';
};

// UI Components
function renderSidebar(activePage) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const icons = {
    Dashboard: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>',
    Materials: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v8m0 0l-4-4m4 4l4-4M12 22v-8m0 0l-4 4m4-4l4 4"></path></svg>',
    Reports: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h7"></path><circle cx="18" cy="18" r="3"></circle></svg>'
  };

  const links = [
    { name: getTranslation('main_page'), href: 'main.html', icon: icons.Dashboard, id: 'main_page' },
    { name: getTranslation('materials'), href: 'materials.html', icon: icons.Materials, id: 'materials' },
    { name: getTranslation('reports'), href: 'reports.html', icon: icons.Reports, id: 'reports' },
    { name: getTranslation('requests'), href: 'requests.html', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>', id: 'requests' }
  ];

  sidebar.innerHTML = `
    <div class="sidebar-header" style="padding-bottom: 2rem; border-bottom: 1px solid var(--border); margin-bottom: 1.5rem; text-align: center;">
    </div>
    
    <nav style="flex: 1;">
      ${links.map(link => `
        <a href="${link.href}" class="nav-link ${activePage === link.id ? 'active' : ''}" style="display: flex; align-items: center; margin-bottom: 0.5rem; color: #5B728D; font-weight: 500;">
          <span style="${State.lang === 'ar' ? 'margin-left: 12px;' : 'margin-right: 12px;'} display: flex; opacity: 0.7;">${link.icon}</span> ${link.name}
        </a>
      `).join('')}
      
      <!-- Styled New Request Button -->
      <a href="new-request.html" class="nav-link ${activePage === 'new_request' ? 'active' : ''}" 
         style="margin-top: 2rem; display: flex; align-items: center; background: #E8F4FD; color: #2E2760; border-radius: 12px; padding: 12px 16px; font-weight: 600;">
        <span style="${State.lang === 'ar' ? 'margin-left: 12px;' : 'margin-right: 12px;'} display: flex;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
        </span> 
        <span data-i18n="new_request">${getTranslation('new_request')}</span>
      </a>
    </nav>

    <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border);">
      <button onclick="logout()" class="nav-link" style="width: 100%; text-align: ${State.lang === 'ar' ? 'right' : 'left'}; background: none; border: none; cursor: pointer; display: flex; align-items: center; color: #5B728D;">
        <span style="${State.lang === 'ar' ? 'margin-left: 12px;' : 'margin-right: 12px;'} display: flex;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg></span> 
        <span data-i18n="logout">${getTranslation('logout')}</span>
      </button>
    </div>
  `;
}

function checkEventAlerts() {
  const now = new Date();
  const upcoming = academicEvents.filter(e => {
    const eventDate = new Date(e.date);
    const diff = eventDate - now;
    return diff > 0 && diff < (5 * 24 * 60 * 60 * 1000); // Within 5 days
  });
  return upcoming.length;
}

function renderTopHeader(showAnnouncement = false) {
  const container = document.getElementById('top-header');
  if (!container) return;

  const alerts = checkEventAlerts();
  const announcementText = alerts > 0
    ? (State.lang === 'ar' ? '⚠️ تنبيه: اقتراب موعد فعاليات مدرسية - يرجى التأكد من توفر الأدوات' : '⚠️ Alert: School events approaching - please ensure material readiness')
    : (State.lang === 'ar' ? 'مرحبًا بك في نظام إدارة ورشة العمل الذكي' : 'Welcome to the Intelligent Workshop Management System');

  container.innerHTML = `
    ${showAnnouncement ? `
    <!-- Top Strip -->
    <div class="announcement-bar">
        <div class="announcement-content">${announcementText}</div>
    </div>
    ` : ''}
    
    <div class="top-header">
        <!-- Mobile Menu Toggle -->
        <button class="menu-toggle" onclick="toggleSidebar()" aria-label="Toggle Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        </button>

        <div class="nav-actions">
            <!-- Notification Bell -->
            <div class="notification-bell">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                ${alerts > 0 ? `<span class="notification-badge">${alerts}</span>` : ''}
            </div>

            <!-- Language Switcher -->
            <div class="lang-switcher-mini">
                <button onclick="setLanguage('en')" class="lang-btn-mini ${State.lang === 'en' ? 'active' : ''}">EN</button>
                <button onclick="setLanguage('ar')" class="lang-btn-mini ${State.lang === 'ar' ? 'active' : ''}">عربي</button>
            </div>
        </div>
    </div>
  `;
}

// Sidebar Mobile Toggle
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  // Create overlay if not exists
  if (!overlay) {
    const newOverlay = document.createElement('div');
    newOverlay.id = 'sidebar-overlay';
    newOverlay.className = 'sidebar-overlay';
    newOverlay.onclick = toggleSidebar;
    document.body.appendChild(newOverlay);
    // Small delay to allow CSS transition
    setTimeout(() => newOverlay.classList.add('active'), 10);
  } else {
    overlay.classList.toggle('active');
    // Remove from DOM after transition if closing
    if (!overlay.classList.contains('active')) {
      setTimeout(() => overlay.remove(), 300);
    }
  }

  sidebar.classList.toggle('open');
}

// Auth Logic
function login(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  if (email) {
    localStorage.setItem('user', email);
    window.location.href = 'main.html';
  }
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// Quick Materials Catalog (for the visual request form)
window.QuickMaterials = [
  { id: 'mat_a4_white', nameKey: 'mat_a4_white', categoryKey: 'cat_basic_stationery' },
  { id: 'mat_pencils', nameKey: 'mat_pencils', categoryKey: 'cat_basic_stationery' },
  { id: 'mat_glue_gun', nameKey: 'mat_glue_gun', categoryKey: 'cat_cutting_gluing' },
  { id: 'mat_acrylic_paints', nameKey: 'mat_acrylic_paints', categoryKey: 'cat_arts_painting' },
  { id: 'mat_foam_sheets', nameKey: 'mat_foam_sheets', categoryKey: 'cat_handicrafts' },
  { id: 'mat_cutters', nameKey: 'mat_cutters', categoryKey: 'cat_measurement' },
  { id: 'mat_building_blocks', nameKey: 'mat_building_blocks', categoryKey: 'cat_educational' },
  { id: 'mat_aprons', nameKey: 'mat_aprons', categoryKey: 'cat_safety' },
  { id: 'mat_storage_boxes', nameKey: 'mat_storage_boxes', categoryKey: 'cat_storage' }
];

// Request Management
window.submitRequest = function (requestData) {
  const newRequest = {
    id: Date.now() + Math.floor(Math.random() * 1000), // More unique
    ...requestData,
    status: 'new',
    date: new Date().toISOString()
  };
  State.requests.push(newRequest);
  localStorage.setItem('app_requests', JSON.stringify(State.requests));
  return newRequest;
};

// Analytics Helpers
window.calculateTotalInventoryItems = function () {
  return State.inventory.reduce((acc, item) => acc + (parseInt(item.quantity) || 0), 0);
};

window.getMostUsedMaterials = function () {
  const usageMap = {};

  // 1. Analyze Requests (Actual usage)
  State.requests.forEach(req => {
    // Clean up item name (simple normalization)
    const name = (req.item || 'Unknown').trim();
    const qty = parseInt(req.qty) || 0;

    if (usageMap[name]) {
      usageMap[name] += qty;
    } else {
      usageMap[name] = qty;
    }
  });

  // 2. Convert to array and sort
  const sorted = Object.entries(usageMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count); // Descending

  // 3. Fallback if no requests: Use mock data for demo purposes if empty
  if (sorted.length === 0) {
    return [
      { name: getTranslation('mat_a4_white'), count: 120 },
      { name: getTranslation('mat_glue_stick'), count: 85 },
      { name: getTranslation('mat_acrylic_paints'), count: 64 },
      { name: getTranslation('mat_scissors'), count: 42 },
      { name: getTranslation('mat_colored_paper'), count: 30 }
    ];
  }

  return sorted.slice(0, 5); // Return top 5
};

// Analytics Mock Data
window.AnalyticsData = {
  monthlyConsumption: [
    { month: 'january', total: 1050 },
    { month: 'february', total: 1200 },
    { month: 'march', total: 950 }
  ],
  categoryTrends: [
    { category: 'cat_basic_stationery', count: 450 },
    { category: 'cat_cutting_gluing', count: 320 },
    { category: 'cat_arts_painting', count: 280 },
    { category: 'cat_handicrafts', count: 210 },
    { category: 'cat_measurement', count: 180 },
    { category: 'cat_educational', count: 150 },
    { category: 'cat_recycled', count: 120 },
    { category: 'cat_safety', count: 90 },
    { category: 'cat_storage', count: 60 }
  ],
  userDemographics: {
    teachers: 65,
    students: 35
  }
};

function checkAuth() {
  const isLoginPage = window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/');
  const user = localStorage.getItem('user');

  if (!user && !isLoginPage) {
    window.location.href = 'index.html';
  } else if (user && isLoginPage) {
    window.location.href = 'main.html';
  }
}

// Academic Schedule Data
const academicEvents = [
  { nameKey: 'event_ramadan', date: '2026-02-18T00:00:00', hijri: '01 Ramadan 1447', icon: 'fa-moon' },
  { nameKey: 'event_foundation', date: '2026-02-22T00:00:00', hijri: '05 Ramadan 1447', icon: 'fa-landmark' },
  { nameKey: 'event_hag_laila', date: '2026-03-04T00:00:00', hijri: '15 Ramadan 1447', icon: 'fa-candy-cane' },
  { nameKey: 'event_eid_fitr', date: '2026-03-08T00:00:00', hijri: '19 Ramadan 1447', icon: 'fa-mosque' },
  { nameKey: 'event_flag_day', date: '2026-03-11T00:00:00', hijri: '22 Ramadan 1447', icon: 'fa-flag' }, // generic flag
  { nameKey: 'event_happiness', date: '2026-03-20T00:00:00', hijri: '01 Shawwal 1447', icon: 'fa-smile' },
  { nameKey: 'event_gifted', date: '2026-04-03T00:00:00', hijri: '15 Shawwal 1447', icon: 'fa-lightbulb' },
  { nameKey: 'event_eid_adha', date: '2026-05-24T00:00:00', hijri: '08 Dhul Hijjah 1447', icon: 'fa-kaaba' },
  { nameKey: 'event_endyear', date: '2026-06-25T00:00:00', hijri: '10 Dhul Hijjah 1447', icon: 'fa-graduation-cap' }
];

// Countdown Logic
function initCountdowns() {
  const grid = document.getElementById('countdown-grid');
  if (!grid) return;

  const now = new Date().getTime();
  const upcoming = academicEvents
    .filter(event => new Date(event.date).getTime() > now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  if (upcoming.length === 0) {
    grid.innerHTML = '<p style="color: var(--text-muted);">No upcoming activities found.</p>';
    return;
  }

  // Render Cards (Horizontal Layout)
  grid.innerHTML = upcoming.map((event, index) => `
    <div class="countdown-card horizontal ${index === 0 ? 'accent' : ''} animate-slide-up" style="animation-delay: ${index * 0.1}s">
        <div class="shield-logo">
            <i class="fas ${event.icon}"></i>
        </div>
        <div class="card-text">
            <h3 data-i18n="${event.nameKey}">${getTranslation(event.nameKey)}</h3>
            <div class="event-date">${new Date(event.date).toLocaleDateString(State.lang === 'ar' ? 'ar-SA' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })} - ${event.hijri}</div>
        </div>
        <div class="timer-container" data-date="${event.date}">
            <div class="timer-unit"><span class="timer-value days">00</span><span class="timer-label" data-i18n="days">${getTranslation('days')}</span></div>
            <div class="timer-unit"><span class="timer-value hours">00</span><span class="timer-label" data-i18n="hours">${getTranslation('hours')}</span></div>
            <div class="timer-unit"><span class="timer-value minutes">00</span><span class="timer-label" data-i18n="minutes">${getTranslation('minutes')}</span></div>
            <div class="timer-unit"><span class="timer-value seconds">00</span><span class="timer-label" data-i18n="seconds">${getTranslation('seconds')}</span></div>
        </div>
    </div>
  `).join('');

  // Update Timers Interval
  function update() {
    const timers = document.querySelectorAll('.timer-container');
    const currentTime = new Date().getTime();

    timers.forEach(timer => {
      const targetDate = new Date(timer.getAttribute('data-date')).getTime();
      const distance = targetDate - currentTime;

      if (distance < 0) {
        timer.innerHTML = '<div style="font-weight: 700; color: #fff;">EVENT STARTED</div>';
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const dEl = timer.querySelector('.days');
      const hEl = timer.querySelector('.hours');
      const mEl = timer.querySelector('.minutes');
      const sEl = timer.querySelector('.seconds');

      if (dEl) dEl.innerText = String(days).padStart(2, '0');
      if (hEl) hEl.innerText = String(hours).padStart(2, '0');
      if (mEl) mEl.innerText = String(minutes).padStart(2, '0');
      if (sEl) sEl.innerText = String(seconds).padStart(2, '0');
    });
  }

  update();
  setInterval(update, 1000);
}



// CSV Export Logic
function exportToCSV() {
  const items = State.inventory;
  const headers = ['ID', 'Name', 'Category', 'Quantity', 'Unit', 'Status'];

  const csvContent = [
    headers.join(','),
    ...items.map(item => {
      const status = getStatus(item.quantity, item.minStock).label;
      const name = item.nameRaw || getTranslation(item.nameKey);
      return [`"${item.id}"`, `"${name}"`, `"${item.categoryKey}"`, item.quantity, item.unitKey, status].join(',');
    })
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventory_report_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// QR Code Logic (Placeholder for demo)
function showQRModal(id, name) {
  // In a real app, use qrcode.js to generate canvas
  // For now, we simulate with a QR API or placeholder
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.href.split('?')[0] + '?id=' + id)}`;

  // Create generic modal if not exists
  let qrModal = document.getElementById('qrModal');
  if (!qrModal) {
    qrModal = document.createElement('div');
    qrModal.id = 'qrModal';
    qrModal.className = 'modal-overlay';
    qrModal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h2>QR Code Access</h2>
                    <button onclick="document.getElementById('qrModal').classList.remove('open')" style="background:none; border:none; cursor:pointer">✕</button>
                </div>
                <div class="qr-display">
                    <img id="qrImage" class="qr-code-img" src="" alt="QR Code">
                    <p id="qrItemName" style="font-weight: 700; color: var(--primary)"></p>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Scan to edit this material on mobile</p>
                </div>
            </div>
        `;
    document.body.appendChild(qrModal);
  }

  document.getElementById('qrImage').src = qrUrl;
  document.getElementById('qrItemName').innerText = name;
  qrModal.classList.add('open');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage();
  initCountdowns();
});
