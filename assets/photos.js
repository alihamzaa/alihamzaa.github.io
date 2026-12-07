/* ============================================================
   PHOTOGRAPHY — pulled from unsplash.com/@alihamza7
   Each photo is served straight from Unsplash (fast + no hosting needed).

   To add an Unsplash photo: open it on Unsplash, right-click the image →
   "Copy image address". The part starting "photo-…" up to "?" is `img`;
   the code at the end of the photo page URL is `id`.

   To add a photo of your own instead, put it in assets/photos/ and use:
   { src: "assets/photos/name.jpg", title: "…", place: "…" }

   Photos show in the order listed. Leave title/place as "" for no caption.
   ============================================================ */
const UNSPLASH_PROFILE = "https://unsplash.com/@alihamza7";
const PHOTO_INTRO = "Landscapes, coastlines and the odd building — mostly from hikes and travel.";

const PHOTOS = [
  { id: "LGh1OTk-_4I", img: "photo-1795850506016-15a97ad08d38", title: "Trail above the ocean", place: "" },
  { id: "nDRjVv9cLpE", img: "photo-1796271631184-3976e5c1c4fa", title: "Glacier lake", place: "" },
  { id: "zsItjtITSEA", img: "photo-1796271631233-b74c69cacde8", title: "Museum of the Future", place: "Dubai" },
  { id: "c3LNb7XcqeU", img: "photo-1795850506022-4dc34ab1f30e", title: "Golden hour through the trees", place: "" },
  { id: "Ctcd6JR-4Vk", img: "photo-1795850712994-6cbaf8cd8e0a", title: "Still water, granite peak", place: "" },
  { id: "dOnzk3l0pOY", img: "photo-1795850506034-1891c69e3997", title: "Silhouettes at sunset", place: "" },
  { id: "CKoiqc8EG24", img: "photo-1796271631193-ee7fd5074b10", title: "The domes", place: "Masjid an-Nabawi, Medina" },
  { id: "mNxzJJOLpfo", img: "photo-1796271631287-6c335b9f48d3", title: "Waves on the rocks", place: "" },
  { id: "_TfykJ0t3S0", img: "photo-1796271631290-9060afa0ce68", title: "Geothermal boardwalk", place: "" },
  { id: "lFRQ92uNVYc", img: "photo-1796271631207-3426447e6bc8", title: "Aspens turning", place: "" },
  { id: "RWa5IiBBUk4", img: "photo-1795855393467-9be26b9bbd20", title: "Alpine lake", place: "" },
  { id: "Iyf9jWRCZEQ", img: "photo-1796271631324-e94952eee9e7", title: "Three birds, golden cliffs", place: "" },
  { id: "t7Zm25aV6L0", img: "photo-1796271631219-e0a2cbd98194", title: "Calligraphy in steel", place: "Dubai" },
  { id: "LXoDQBeAnhg", img: "photo-1796271631284-c9aa311c1279", title: "Cabin in the pines", place: "" },
  { id: "10WHGr_xJEY", img: "photo-1796271631285-0e356804b997", title: "Catamaran", place: "" },
  { id: "upx9UOH-R78", img: "photo-1795850506034-0743a8955c16", title: "Golden hour picnic", place: "" },
  { id: "qJ_XX8e3IZo", img: "photo-1796271631195-66eeaa65d0a0", title: "Turquoise lakes", place: "" },
  { id: "5nOid6tWle4", img: "photo-1795850713009-3efa5dc3a93b", title: "Heading out", place: "" },
  { id: "4wtH8ua0BBY", img: "photo-1796271631230-138307865036", title: "Shade", place: "" },
  { id: "U_D45TuiHqM", img: "photo-1795850713013-ac1921720cdd", title: "Meadow stream", place: "" },
  { id: "lVp7l2DuKM8", img: "photo-1796271631292-2df73026636c", title: "Looking out", place: "" },
  { id: "MivHtQOl438", img: "photo-1796271631313-56f76e5199aa", title: "Coastline", place: "" },
  { id: "wiP5KTRWVYg", img: "photo-1796271631299-5e09ac5d05c8", title: "Beach day", place: "" },
  { id: "UfcM0L2SKYE", img: "photo-1795850480620-2e1a9a59c0bc", title: "The long way down", place: "" },
  { id: "Mw4860EqE9Y", img: "photo-1795850713007-56505c881c6d", title: "", place: "" },
];
