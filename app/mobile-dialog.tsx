'use client'
import { Box, Camera, XIcon } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ProductType } from '@/zustandStores/useProductStore'

interface Props {
  product: ProductType | undefined
  setProduct: (value?: ProductType | undefined) => void
}

export function MobileDialog({ product, setProduct }: Props) {
  const reset = () => {
    setProduct(undefined)
  }

  console.log(product)
  return (
    <Dialog
      open={Boolean(product)}
      onOpenChange={(value) => {
        if (!value) {
          reset()
        }
      }}
    >
      <DialogContent
        className='h-screen sm:h-[600px] sm:max-w-full max-w-[calc(100%)] p-0 items-start flex flex-col gap-4'
        showCloseButton={false}
      >
        <DialogHeader className='hidden'>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
        </DialogHeader>
        <div className='relative h-[70%] w-full'>
          <img src={product?.imgLink} alt={product?.name} className='h-full w-full object-cover border relative' />
          {/* Close Button */}
          <button
            className='w-6 h-6 absolute top-2 right-2 flex items-center justify-center border rounded-full bg-gray-400/80 cursor-pointer hover:bg-gray-500'
            onClick={reset}
          >
            <XIcon className='w-4 h-4 text-white' />
          </button>

          <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 items-center'>
            {/* Camera button */}
            <button className='border border-white/10 rounded-full p-3 bg-zinc-800/20 backdrop-blur-md hover:bg-zinc-800/30 transition cursor-pointer'>
              <Camera className='w-6 h-6' />
            </button>
            {/* Preview 3D */}
            <Button className='rounded-full absolute right-[calc(-220%)]' size='default'>
              <Box className='w-6 h-6' /> <span>Xem 3D</span>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className='p-2 w-full flex flex-col gap-3'>
          <div className='flex gap-2 items-center shadow-md p-2'>
            <img src={product?.imgLink} alt='Product Image' className='w-11 h-11' />
            <span className='truncate text-sm'>{product?.name}</span>
          </div>
          {/* CTA */}
          <div className='flex gap-1 items-center flex-1'>
            <Button className='w-[50%] rounded-xs bg-foreground/20' variant='secondary'>
              Thêm vào giỏ hàng
            </Button>
            <Link href={'product/' + product?.id} className='w-[50%]'>
              <Button className='w-full rounded-xs'>Mua ngay</Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
