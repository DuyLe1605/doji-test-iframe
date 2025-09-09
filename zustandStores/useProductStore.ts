import { create } from "zustand";

export interface ProductType {
    id: string;
    name: string;
    price: string;
    imgLink: string;
    iframeLink: string;
}

interface ProductStoreType {
    product: ProductType | undefined;
    setProduct: (value?: ProductType | undefined) => void;
}
const useProductStore = create<ProductStoreType>((set, _get) => ({
    product: undefined,
    setProduct: (product?: ProductType | undefined) => {
        set({ product });
    },
}));

export default useProductStore;
