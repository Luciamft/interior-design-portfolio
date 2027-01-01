export type GalleryImage = {
  src: string;
  alt: string;
};

// TODO: Replace all placeholders with Lucía's real projects, details and material studies.
export const galleryImages: GalleryImage[] = [
  ["photo-1600566753086-00f18fb6b3ea", "Salón neutro con riqueza de texturas"],
  ["photo-1600607687939-ce8a6c25118c", "Cocina mínima en madera cálida"],
  ["photo-1600210492486-724fe5c67fb0", "Salón contemporáneo de formas escultóricas"],
  ["photo-1600566753190-17f0baa2a6c3", "Comedor bañado por la luz natural"],
  ["photo-1600585154340-be6161a56a0c", "Interior contemporáneo abierto al jardín"],
  ["photo-1600566753051-f0b89df2dd90", "Dormitorio sereno en tonos tierra"],
  ["photo-1615874959474-d609969a20ed", "Detalle de mobiliario en roble"],
  ["photo-1616486338812-3dadae4b4ace", "Espacio de estar moderno y tranquilo"],
  ["photo-1615529182904-14819c35db37", "Baño revestido de piedra natural"],
  ["photo-1618219944342-824e40a13285", "Mobiliario curvo bajo una luz cálida"],
  ["photo-1615874694520-474822394e73", "Composición editorial de dormitorio"],
  ["photo-1600607687920-4e2a09cf159d", "Detalle de cocina cálida y minimalista"],
  ["photo-1600607688969-a5bfcd646154", "Comedor contemporáneo en tonos neutros"],
  ["photo-1600573472550-8090b5e0745e", "Salón rico en materiales naturales"],
  ["photo-1600566752734-2a0cd7a6ba89", "Pasillo de líneas arquitectónicas"],
  ["photo-1600210491369-e753d80a41f3", "Capas de texturas en un interior"],
  ["photo-1617104678098-de229db51175", "Espacio de trabajo sereno"],
  ["photo-1600566752355-35792bedcfea", "Detalle refinado de baño"],
  ["photo-1618220179428-22790b461013", "Salón suave en tonos arena"],
  ["photo-1618221195710-dd6b41faaea6", "Interior articulado alrededor del arte"],
].map(([id, alt]) => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`,
  alt,
}));
