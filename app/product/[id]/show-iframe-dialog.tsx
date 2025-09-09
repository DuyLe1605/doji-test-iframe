"use client";
import { XIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ProductType } from "@/zustandStores/useProductStore";

interface Props {
    product: ProductType | undefined;
    setProduct: (value?: ProductType | undefined) => void;
}

export function IframeDialog({ product, setProduct }: Props) {
    const reset = () => {
        setProduct(undefined);
    };

    console.log(product);
    return (
        <Dialog
            open={Boolean(product)}
            onOpenChange={(value) => {
                if (!value) {
                    reset();
                }
            }}
        >
            <DialogContent
                className="h-screen sm:h-[700px] sm:max-w-[600px] h-max-w-[calc(100%)] p-0 items-start flex flex-col gap-4"
                showCloseButton={false}
            >
                <DialogHeader className="hidden">
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you&apos;re done.
                    </DialogDescription>
                </DialogHeader>

                <div className="relative h-[100%] w-full">
                    {product ? (
                        <iframe
                            src={product.iframeLink}
                            className="w-full h-full overflow-hidden"
                            style={{ border: "none" }}
                            title={product.name}
                            scrolling="no"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-pink-400">
                            Iframe do BM cung cấp
                        </div>
                    )}
                    {/* Close Button */}
                    <button
                        className="w-6 h-6 absolute top-2 right-2 flex items-center justify-center border rounded-full bg-gray-400/80 cursor-pointer hover:bg-gray-500"
                        onClick={reset}
                    >
                        <XIcon className="w-4 h-4 text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-2 w-full flex flex-col gap-3">
                    <div className="flex gap-2 items-center shadow-md p-2">
                        <img src={product?.imgLink} alt="Product Image" className="w-11 h-11" />
                        <span className="truncate text-sm">{product?.name}</span>
                    </div>
                    {/* CTA */}
                    <div className="flex gap-1 items-center flex-1">
                        <Button className="w-[50%] rounded-xs bg-red/20" variant="secondary">
                            Thêm vào giỏ hàng
                        </Button>
                        <Link href={"product/" + product?.id} className="w-[50%]">
                            <Button className="w-full rounded-xs">Mua ngay</Button>
                        </Link>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
