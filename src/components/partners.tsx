import Image from "next/image";
import { Text } from "opub-ui";
import asdmaLogo from "../assets/partners/ASDMA3.svg";
import hpsdmaLogo from "../assets/partners/hp.png";
import OSDMA_logo from "../assets/partners/OSDMA_logo.jpg";
import pjmcLogo from "../assets/partners/PJMc.png";
import rockefellerLogo from "../assets/partners/Rockefeller.png";

export function Partners() {
    return (
        <section
            className="flex h-full w-full min-w-0 max-w-full bg-baseGreenSolid5 px-5 py-6 lg:px-6 lg:py-20"
            aria-labelledby="partners section"
        >
            <div className="container flex w-full min-w-0 max-w-full flex-wrap gap-8 lg:flex-nowrap lg:gap-24">
                <div className="flex w-full min-w-0 max-w-full flex-col gap-9 lg:w-auto">
                    <Text className="block max-w-full whitespace-normal text-basePureBlack" variant="headingXl">
                        Supported by
                    </Text>
                    <div className="flex w-full min-w-0 flex-row flex-wrap items-center gap-6 lg:w-auto lg:flex-nowrap lg:gap-12">
                        <div className="flex w-full min-w-0 max-w-[220px] flex-col gap-4 text-center lg:w-auto">
                            <div className="flex h-40 flex-col items-start justify-center self-stretch rounded-2 bg-surfaceDefault p-4">
                                <Image
                                    src={rockefellerLogo}
                                    width={193}
                                    height={66}
                                    alt="Rockefeller Logo"
                                    className="h-auto w-full min-w-0 max-w-full object-contain"
                                    style={{
                                        width: "193",
                                        height: "66",
                                    }}
                                />
                            </div>

                            <div className="mx-auto w-full max-w-[183px]">
                                <Text variant="bodyMd" fontWeight="bold" as="h3">
                                    The Rockefeller Foundation
                                </Text>
                            </div>
                        </div>
                        <div className="flex w-full min-w-0 max-w-[220px] flex-col gap-4 text-center lg:w-auto">
                            <div className="flex h-40 flex-col items-start justify-center self-stretch rounded-2 bg-surfaceDefault p-4">
                                <Image
                                    src={pjmcLogo}
                                    width={194}
                                    height={72}
                                    alt="PJMF Logo"
                                    className="h-auto w-full min-w-0 max-w-full object-contain"
                                    style={{
                                        width: "194",
                                        height: "72",
                                    }}
                                />
                            </div>
                            <div className="mx-auto w-full max-w-[183px]">
                                <Text variant="bodyMd" fontWeight="bold" as="h3">
                                    Patrick J McGovern Foundation
                                </Text>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex w-full min-w-0 max-w-full flex-col gap-9 lg:w-auto">
                    <Text className="block max-w-full whitespace-normal text-basePureBlack" variant="headingXl">
                        In Collaboration with{" "}
                    </Text>
                    <div className="flex w-full min-w-0 flex-row flex-wrap items-center gap-6 lg:w-auto lg:flex-nowrap lg:gap-12">
                        <div className="flex w-full min-w-0 max-w-[220px] flex-col gap-4 text-center lg:w-auto">
                            <div className="flex h-40 flex-col items-center justify-center self-stretch rounded-2 bg-surfaceDefault p-4">
                                <Image
                                    src={asdmaLogo}
                                    width={192}
                                    height={72}
                                    alt="ASDMA Logo"
                                    className="h-auto w-full min-w-0 max-w-full object-contain"
                                    style={{
                                        width: "192",
                                        height: "72",
                                    }}
                                />
                            </div>

                            <div className="mx-auto w-full max-w-[183px]">
                                <Text variant="bodyMd" fontWeight="bold" as="h3">
                                    Assam State Disaster Management Authority
                                </Text>
                            </div>
                        </div>

                        <div className="flex w-full min-w-0 max-w-[220px] flex-col gap-4 text-center lg:w-auto">
                            <div className="flex h-40 flex-col items-center justify-center self-stretch rounded-2 bg-surfaceDefault p-4">
                                <Image
                                    src={hpsdmaLogo}
                                    width={192}
                                    height={72}
                                    alt="HPSDMA Logo"
                                    className="h-auto w-full min-w-0 max-w-full object-contain"
                                    style={{
                                        width: "80%",
                                        height: "auto",
                                    }}
                                />
                            </div>
                            <div className="mx-auto w-full max-w-[221px]">
                                <Text variant="bodyMd" fontWeight="bold" as="h3">
                                    Himachal Pradesh State Disaster Management Authority
                                </Text>
                            </div>
                        </div>
                        <div className="flex w-full min-w-0 max-w-[220px] flex-col gap-4 text-center lg:w-auto">
                            <div className="flex h-40 flex-col items-center justify-center self-stretch rounded-2 bg-surfaceDefault p-4">
                                <Image
                                    src={OSDMA_logo}
                                    width={192}
                                    height={72}
                                    alt="HPSDMA Logo"
                                    className="h-auto w-full min-w-0 max-w-full object-contain"
                                    style={{
                                        width: "80%",
                                        height: "auto",
                                    }}
                                />
                            </div>
                            <div className="mx-auto w-full max-w-[221px]">
                                <Text variant="bodyMd" fontWeight="bold" as="h3">
                                    Odisha State Disaster Management Authority
                                </Text>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
