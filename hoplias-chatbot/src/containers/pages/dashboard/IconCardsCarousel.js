/* eslint-disable react/no-array-index-key */
import React from 'react';
import IconCard from '../../../components/cards/IconCard';
import GlideComponent from '../../../components/carousel/GlideComponent';

const IconCardsCarousel = ({
  className = 'icon-cards-row',
  coordinators,
  specie,
  folder,
  ideogram,
}) => {
  const data = [
    {
      title: 'dashboards.coordinators',
      icon: 'simple-icon-people',
      value: coordinators.length,
    },
    {
      title: 'dashboards.species',
      icon: 'simple-icon-user-follow',
      value: specie,
    },
    {
      title: 'dashboards.folders',
      icon: 'simple-icon-calendar',
      value: folder.length,
    },
    {
      title: 'dashboards.ideogram',
      icon: 'iconsminds-affiliate',
      value: ideogram.length,
    },
  ];

  return (
    <div className={className}>
      <GlideComponent
        settings={{
          gap: 5,
          perView: 4,
          type: 'carousel',
          breakpoints: {
            320: { perView: 1 },
            576: { perView: 2 },
          },
          hideNav: true,
        }}
      >
        {data.map((item, index) => {
          return (
            <div key={`icon_card_${index}`}>
              <IconCard {...item} className="mb-4" />
            </div>
          );
        })}
      </GlideComponent>
    </div>
  );
};
export default IconCardsCarousel;
