
BEGIN;

-- ==========================================
-- TWIGGY GENIE: RESTAURANTS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS public.restaurants (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    cuisine TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    lat DOUBLE PRECISION NOT NULL
        CHECK (lat BETWEEN -90 AND 90),
    lng DOUBLE PRECISION NOT NULL
        CHECK (lng BETWEEN -180 AND 180),
    rating NUMERIC(2,1) NOT NULL
        CHECK (rating BETWEEN 0 AND 5),
    open_hours TEXT NOT NULL,
    is_open BOOLEAN NOT NULL DEFAULT TRUE,
    price_band INTEGER NOT NULL
        CHECK (price_band BETWEEN 1 AND 4)
);

-- ==========================================
-- TWIGGY GENIE: DISHES TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS public.dishes (
    id TEXT PRIMARY KEY,

    restaurant_id TEXT NOT NULL
        REFERENCES public.restaurants(id)
        ON DELETE RESTRICT,

    name TEXT NOT NULL,

    veg_type TEXT NOT NULL
        CHECK (veg_type IN ('veg', 'egg', 'nonveg')),

    jain_friendly BOOLEAN NOT NULL DEFAULT FALSE,

    spice_level INTEGER NOT NULL
        CHECK (spice_level BETWEEN 0 AND 5),

    allergens TEXT[] NOT NULL DEFAULT '{}',

    price INTEGER NOT NULL
        CHECK (price > 0),

    prep_minutes INTEGER NOT NULL
        CHECK (prep_minutes > 0),

    rating NUMERIC(2,1) NOT NULL
        CHECK (rating BETWEEN 0 AND 5),

    CHECK (NOT jain_friendly OR veg_type = 'veg')
);

-- ==========================================
-- PERFORMANCE INDEXES
-- ==========================================

CREATE INDEX IF NOT EXISTS idx_restaurants_city
ON public.restaurants(city);

CREATE INDEX IF NOT EXISTS idx_restaurants_cuisine
ON public.restaurants(cuisine);

CREATE INDEX IF NOT EXISTS idx_restaurants_open
ON public.restaurants(is_open);

CREATE INDEX IF NOT EXISTS idx_dishes_restaurant
ON public.dishes(restaurant_id);

CREATE INDEX IF NOT EXISTS idx_dishes_veg_type
ON public.dishes(veg_type);

CREATE INDEX IF NOT EXISTS idx_dishes_price
ON public.dishes(price);

CREATE INDEX IF NOT EXISTS idx_dishes_allergens
ON public.dishes USING GIN(allergens);

-- ==========================================
-- DATABASE SECURITY
-- ==========================================

ALTER TABLE public.restaurants
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.dishes
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.restaurants
FROM anon, authenticated;

REVOKE ALL ON public.dishes
FROM anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
ON public.restaurants, public.dishes
TO service_role;

COMMIT;
