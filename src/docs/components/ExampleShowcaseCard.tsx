import React from 'react';

export interface ExampleShowcaseCardProps {
  title?: string;
  caption?: string;
  centered?: boolean;
  children: React.ReactNode;
}

/**
 * Light-blue container (`#EDF5FF`) that frames live UI component and screen
 * reproductions inside the documentation, clearly separating real examples
 * from editorial prose and reference tables.
 */
export const ExampleShowcaseCard: React.FC<ExampleShowcaseCardProps> = ({
  title,
  caption,
  centered = false,
  children,
}) => (
  <figure className="rounded-[12px] bg-[#EDF5FF] p-5 sm:p-6 space-y-4">
    {title && (
      <h4 className="font-rawline font-bold text-[18px] leading-[26px] text-[#071D41]">
        {title}
      </h4>
    )}
    <div className={centered ? 'flex justify-center' : 'w-full'}>
      {children}
    </div>
    {caption && (
      <figcaption className="font-rawline text-[13px] leading-[19px] text-[#3D4551]">
        {caption}
      </figcaption>
    )}
  </figure>
);
