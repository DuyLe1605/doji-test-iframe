"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import useProductStore from "@/zustandStores/useProductStore";

import { IframeDialog } from "./show-iframe-dialog";
import { productData } from "@/app/data";

export default function ProductDetail() {
    const [hasCamera, setHasCamera] = useState<boolean | null>(null); // 👈 State mới

    const { product: productState, setProduct } = useProductStore();
    const params = useParams();
    const id = params.id;

    const product = productData.find((item) => item.id === id);

    useEffect(() => {
        const checkCamera = async () => {
            if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
                console.log("❌ Trình duyệt không hỗ trợ enumerateDevices.");
                setHasCamera(false);
                return;
            }

            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                const foundCamera = devices.some((device) => device.kind === "videoinput");
                setHasCamera(foundCamera);
                toast(foundCamera ? "✅ Có camera." : "❌ Không tìm thấy camera.");
            } catch (error) {
                console.error("Lỗi khi kiểm tra camera:", error);
                setHasCamera(false);
            }
        };

        checkCamera();
    }, []);

    console.log(hasCamera ? "✅ Có camera." : "❌ Không tìm thấy camera.");

    if (!product) return <div>Không tìm thấy sp</div>;
    console.log("product", product);

    return (
        <div className="max-w-7xl mx-auto px-2 mt-4">
            <IframeDialog product={productState} setProduct={setProduct} />
            <div className="flex flex-col md:flex-row gap-3 md:gap-8">
                {/* Image */}
                <img
                    src={product.imgLink}
                    alt="Product Image"
                    className="w-[80%] mx-auto md:mx-0 md:w-[50%]  aspect-square md:border"
                />
                {/* Detail */}
                <div className="flex flex-col items-center md:items-start gap-2">
                    <h1 className="text-lg lg:text-3xl font-semibold">{product.name}</h1>
                    <p className=" w-full mt-2">
                        Mã sản phẩm <strong>{product.id}</strong>
                    </p>
                    <div className="py-2 px-5 bg-foreground/5 flex gap-5 items-center w-full">
                        Giá: <span className="text-red-500 text-xl md:text-2xl font-bold">{product.price}</span>
                    </div>

                    <div className="flex gap-2 items-start mt-5">
                        <CircleCheck className="w-4 h-4 text-red-500 mt-[3px]" />
                        <span className="text-md max-w-[67%]">
                            Giá bán có thể thay đổi tùy thuộc vào kích thước và trọng lượng thực tế của sản phẩm
                        </span>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col gap-3 w-full md:max-w-[80%] mt-10">
                        <Button className="uppercase bg-red-600  hover:bg-red-500">Mua ngay</Button>
                        <div className="flex gap-4">
                            <Button
                                variant="secondary"
                                className="uppercase bg-foreground/20 hover:bg-foreground/30 w-[calc(50%-8px)]"
                            >
                                Thêm vào giỏ
                            </Button>
                            <Button
                                variant="secondary"
                                className="uppercase bg-foreground/20 hover:bg-foreground/30 w-[calc(50%-8px)]"
                            >
                                Gọi ngay (Miễn phí)
                            </Button>
                        </div>
                        <Button className="uppercase bg-red-600 hover:bg-red-500" onClick={() => setProduct(product)}>
                            <img src="/TryronIcon.png" alt="" className="w-4 h-4" />
                            Đeo thử ngay
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
