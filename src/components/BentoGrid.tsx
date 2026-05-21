type BentoItem = {
    href?: string;
    rowSpan: number;
    photo?: {
        photoUrl: string;
        photoStyle: "middle" | "left" | "right";
    }
    title: string;
    description: string;
    style: "left" | "right" | "middle" | "middleSmall";
}

type BentoGridProps = {
    items: BentoItem[];
    rows: number;
    columns: number;
    title: string;
}

function getCssByStyle(style: BentoItem["style"]) {
    switch (style) {
        case "left":
        return "lg:rounded-l-4xl" ;

        case "middle":
        return "max-lg:rounded-4xl";

        case "right":
        return "lg:rounded-r-4xl";

        case "middleSmall":
        return "max-lg:rounded-t-4xl";

        default:
        return "";
    }
}

function getHeightByStyle(style: BentoItem["style"]) {
    if (style === "middleSmall") {
        return "h-50.5";
    } else {
        return "h-105"
    }
}

const BentoGrid = ({items, rows, columns, title}: BentoGridProps) => (
    <div className="mx-auto w-full max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <p className="mx-auto mt-2 text-center text-4xl font-semibold tracking-tight text-balance text-[#E3BE97] sm:text-5xl">
            {title}
        </p>
        <div className={`mt-10 grid w-full gap-4 sm:mt-16 lg:grid-cols-${columns} lg:grid-rows-${rows}`}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className={`relative ${getHeightByStyle(item.style)} overflow-hidden w-full lg:row-span-${item.rowSpan}`}
                >
                    <div className={`absolute inset-px rounded-lg bg-stone-800 ${getCssByStyle(item.style)}`}>
                    <div className={`relative flex flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] ${getCssByStyle(item.style)}`}>
                        <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0 w-full flex flex-col items-center justify-center">
                            {item.href ? 
                                <a className="mt-2 text-lg font-medium tracking-tight text-white text-center cursor-pointer transition-all duration-500 ease-in-out hover:text-[#E3BE97] after:content-['_↗']">
                                    {item.title}
                                </a>
                            :
                                <p className="mt-2 text-lg font-medium tracking-tight text-white text-center">
                                    {item.title}
                                </p>
                            }
                            
                            <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                                {item.description}
                            </p>
                        </div>

                        {item.photo && (
                            <BentoImage photoStyle={item.photo.photoStyle} photoUrl={item.photo.photoUrl} />
                        )}
                        </div>
                    </div>
                    <div className={`pointer-events-none absolute inset-px rounded-lg outline outline-white/10 ${getCssByStyle(item.style)}`} />
                </div>
            ))}
        </div>
    </div>
)

export default BentoGrid;


type BentoImageProps = {
  photoUrl: NonNullable<BentoItem["photo"]>["photoUrl"]
  photoStyle: NonNullable<BentoItem["photo"]>["photoStyle"]
};

const BentoImage = ({ photoUrl, photoStyle }: BentoImageProps) => {
  if (photoStyle === "left") {
    return (
      <div className="relative min-h-120 w-full grow">
        <div className="absolute inset-px top-10 left-0 bottom-0 right-10 overflow-hidden rounded-tr-xl bg-gray-900/60 outline outline-white/10">
          <img
            alt=""
            aria-label="hidden"
            src={photoUrl}
            className="w-full object-cover object-bottom"
          />
        </div>
      </div>
    );
  }

  if (photoStyle === "middle") {
    return (
      <div className="relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-md">
        <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-xl bg-stone-900 outline outline-white/20">
          <img
            alt=""
            aria-label="hidden"
            src={photoUrl}
            className="h-full object-fill object-top"
          />
        </div>
      </div>
    );
  }

  if (photoStyle === "right") {
    return (
      <div className="relative min-h-120 w-full grow">
        <div className="absolute inset-px top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-gray-900/60 outline outline-white/10">
          <img
            alt=""
            aria-label="hidden"
            src={photoUrl}
            className="w-full object-cover object-bottom"
          />
        </div>
      </div>
    );
  }

  return null;
};
