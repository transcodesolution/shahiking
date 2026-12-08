import Image from "next/image";
import { whychooseData } from "@/data/buy/categories";
import { SiTicktick } from "react-icons/si";

export default function WhyChooseUs() {
  return (
    <section className="relative z-0 overflow-hidden bg-white">

      <Image
        src="/Image/homepage/whychoose_left.webp"
        alt=""
        aria-hidden="true"
        width={417}
        height={342}
        sizes="(min-width: 1536px) 417px, 0px"
        className="pointer-events-none absolute left-0 top-31.75 z-0 hidden h-auto w-[clamp(300px,27.15vw,417px)] 2xl:block"
      />
      <Image
        src="/Image/homepage/why_img_left.webp"
        alt=""
        aria-hidden="true"
        width={251}
        height={251}
        sizes="(min-width: 1536px) 251px, 0px"
        className="pointer-events-none absolute left-[clamp(160px,14.58vw,224px)] top-43 z-0 hidden h-auto w-[clamp(180px,16.35vw,251px)] 2xl:block"
      />
      <Image
        src="/Image/homepage/whychoose_right.webp"
        alt=""
        aria-hidden="true"
        width={417}
        height={342}
        sizes="(min-width: 1536px) 417px, 0px"
        className="pointer-events-none absolute right-0 top-31.75 z-0 hidden h-auto w-[clamp(300px,27.15vw,417px)] 2xl:block"
      />
      <Image
        src="/Image/homepage/why_img_right.webp"
        alt=""
        aria-hidden="true"
        width={251}
        height={251}
        sizes="(min-width: 1536px) 251px, 0px"
        className="pointer-events-none absolute right-[clamp(160px,14.58vw,224px)] top-43 z-0 hidden h-auto w-[clamp(180px,16.35vw,251px)] 2xl:block"
      />

      <div className="page-container relative z-10">
        <div className="relative py-8 sm:py-10 md:py-15 lg:py-16">

          <div className="mb-6 text-center">
            <h2 className="display-heading mb-4 font-semibold text-primary">
              Why Choose Shahiking?
            </h2>

            <p className="body-md text-black">
              Not Just Snacks. A Standard.
            </p>
          </div>
          <div className="mx-auto flex w-full max-w-124.5 flex-col">
            {whychooseData.map((item) => (
              <div
                key={item.name}
                className="flex w-full items-center justify-center py-3"
              >
                <div className="w-full rounded-[40px] border-2 border-secondary px-4 py-4 shadow-xs shadow-[#0000004D] sm:px-5">
                  <p className="body-md flex items-center justify-center gap-2 text-center font-medium text-black">
                    <span className="shrink-0 text-primary">
                      <SiTicktick aria-hidden="true" />
                    </span>

                    <span>{item.name}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
