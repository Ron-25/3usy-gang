"use client";

import { MobileMenu } from "./MobileMenu";
import { SearchOverlay } from "./SearchOverlay";
import { CartDrawer } from "./CartDrawer";
import { Toast } from "./Toast";
import { QuickAddModal, SizeGuideModal } from "@/components/product/Modals";

export function GlobalOverlays() {
  return (
    <>
      <MobileMenu />
      <SearchOverlay />
      <CartDrawer />
      <QuickAddModal />
      <SizeGuideModal />
      <Toast />
    </>
  );
}
