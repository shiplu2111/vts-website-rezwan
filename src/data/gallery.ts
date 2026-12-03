export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: "Catalog & Cabins" | "COP / LOP & Displays" | "Technical Layouts" | "Brand";
}

export interface GalleryVideo {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  poster: string;
}

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: "vts-hero-showcase",
    src: "/assets/videos/vidoe1.mp4",
    title: "Kasper & VTS Vertical Mobility Showcase",
    subtitle: "Precision German-heritage elevator engineering and architectural cabin finishes.",
    poster: "/assets/brand/cover.jpeg",
  },
  {
    id: "vts-factory-tower",
    src: "/assets/videos/vidoe2.mp4",
    title: "Manufacturing Excellence & 118m Test Tower",
    subtitle: "Automated robot door panel production line and 7m/s high-speed testing.",
    poster: "/assets/images/image1.jpeg",
  },
  {
    id: "vts-installation-safety",
    src: "/assets/videos/vidoe3.mp4",
    title: "Installation, Modernization & 24/7 Service",
    subtitle: "VTS engineering teams delivering safe vertical transportation across Bangladesh.",
    poster: "/assets/images/image20.jpeg",
  },
];

const imageFiles = [
  "image01.jpeg", "image02.jpeg", "image03.jpeg", "image04.jpeg", "image05.jpeg",
  "image06.jpeg", "image07.jpeg", "image08.jpeg", "image09.jpeg", "image10.jpeg",
  "image11.jpeg", "image12.jpeg", "image13.jpeg", "image14.jpeg", "image15.jpeg",
  "image16.jpeg", "image17.jpeg", "image18.jpeg", "image19.jpeg", "image20.jpeg",
  "image21.jpeg", "image22.jpeg", "image23.jpeg", "image24.jpeg", "image25.jpeg",
  "image26.jpeg", "image27.jpeg", "image28.jpeg", "image29.jpeg", "image30.jpeg",
  "image31.jpeg", "image32.jpeg", "image33.jpeg", "image34.jpeg",
  "image1.jpeg", "image2.jpeg", "image3.jpeg", "image4.jpeg", "image5.jpeg",
  "image6.jpeg", "image7.jpeg", "image8.jpeg", "image9.jpeg",
  "image110.jpeg", "image111.jpeg", "image121.jpeg", "image131.jpeg",
];

function classifyImage(filename: string, index: number): GalleryImage["category"] {
  if (filename === "image1.jpeg" || filename === "image2.jpeg" || filename === "image3.jpeg") {
    return "COP / LOP & Displays";
  }
  if (index % 3 === 0) return "Technical Layouts";
  return "Catalog & Cabins";
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "brand-cover",
    src: "/assets/brand/cover.jpeg",
    title: "VTS Official Corporate Profile & Partner Brands",
    category: "Brand",
  },
  ...imageFiles.map((file, idx) => ({
    id: `asset-${file.replace(".jpeg", "")}`,
    src: `/assets/images/${file}`,
    title: `Kasper & VTS Technical Catalog — Sheet ${idx + 1}`,
    category: classifyImage(file, idx),
  })),
];
