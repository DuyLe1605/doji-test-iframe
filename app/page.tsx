"use client";
import Image from "next/image";
import React, { useState } from "react";
import { isBrowser, isMobile } from "react-device-detect";
import { useRouter } from "next/navigation";

import useProductStore, { ProductType } from "@/zustandStores/useProductStore";
import { MobileDialog } from "@/app/mobile-dialog";
import { productData } from "@/app/data";

export default function ProductPage() {
    const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
    const { product, setProduct } = useProductStore();
    const router = useRouter();

    console.log(isBrowser, isMobile);

    const setMobileProduct = (product: ProductType) => {
        if (isMobile) {
            setProduct(product);
            console.log(1111);
        }
    };

    return (
        <div className="flex max-w-7xl mx-auto gap-6 p-6">
            <MobileDialog product={product} setProduct={setProduct} />
            {/* Left side: product grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
                {productData.map((product) => (
                    <div
                        key={product.id}
                        className="border hover:border-gray-900 dark:hover:border-gray-500 p-2 cursor-pointer hover:shadow-lg"
                        onClick={() => {
                            setSelectedProduct(product);
                            setMobileProduct(product);
                        }}
                    >
                        <div className="relative">
                            <img
                                src={product.imgLink}
                                alt={product.name}
                                className="w-full h-40 object-cover mb-2 relative"
                            />
                            <Image
                                src="/TryronIcon.png"
                                alt="Tryron Icon"
                                width={20}
                                height={20}
                                className="absolute bottom-0 right-0"
                            />
                        </div>

                        <p className="text-sm text-center line-clamp-3">{product.name}</p>
                        <p className="text-red-600 font-semibold text-center mt-2">{product.price}</p>
                    </div>
                ))}
            </div>

            {/* Right side: iframe */}

            <div className="lg:flex lg:flex-col w-[400px]  2xl:w-[600px] h-[600px] xl:h-[680px]  border hidden">
                {/* Iframe chiếm toàn bộ không gian trống */}
                <div className="flex-1 ">
                    {selectedProduct ? (
                        <iframe
                            src={selectedProduct.iframeLink}
                            className="w-full h-full  overflow-hidden"
                            style={{ border: "none", overflow: "hidden" }}
                            scrolling="no"
                            title={selectedProduct.name}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-pink-400">
                            Iframe do BM cung cấp
                        </div>
                    )}
                </div>

                {/* Phần thông tin dính đáy */}
                {selectedProduct && (
                    <div className="flex-shrink-0 p-4 border-t bg-white">
                        <p className="text-sm mb-2">💍 {selectedProduct.name}</p>
                        <div className="flex gap-2">
                            <button className="cursor-pointer flex-1 border py-2 text-gray-700 hover:bg-gray-100">
                                Thêm vào giỏ hàng
                            </button>
                            <button
                                className="cursor-pointer flex-1 bg-red-600 text-white py-2 hover:bg-red-700"
                                onClick={() => {
                                    router.push(`product/${selectedProduct.id}`);
                                }}
                            >
                                Mua ngay
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
