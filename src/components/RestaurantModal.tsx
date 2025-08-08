import React, { useState } from 'react';
import styled from 'styled-components';
import { Restaurant, Sauna } from '../types';

interface SaunaDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  sauna: Sauna;
  restaurants: Restaurant[];
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export const SaunaDetailModal: React.FC<SaunaDetailModalProps> = ({
  isOpen,
  onClose,
  sauna,
  restaurants,
  onRestaurantClick
}) => {
  const [activeTab, setActiveTab] = useState<'sauna' | 'restaurants'>('sauna');

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>🧖‍♂️ {sauna.name}</Title>
          <CloseButton onClick={onClose}>×</CloseButton>
        </Header>
        
        <TabContainer>
          <TabButton 
            active={activeTab === 'sauna'} 
            onClick={() => setActiveTab('sauna')}
          >
            サウナ詳細
          </TabButton>
          <TabButton 
            active={activeTab === 'restaurants'} 
            onClick={() => setActiveTab('restaurants')}
          >
            周辺グルメ ({restaurants.length})
          </TabButton>
        </TabContainer>
        
        <Content>
          {activeTab === 'sauna' ? (
            <SaunaDetails>
              <SaunaInfo>
                <InfoRow>
                  <InfoLabel>📍 住所</InfoLabel>
                  <InfoValue>{sauna.address}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>💰 料金</InfoLabel>
                  <InfoValue>¥{sauna.pricing.adult.toLocaleString()}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>⭐ 評価</InfoLabel>
                  <InfoValue>{sauna.ratings.overall.toFixed(1)} ({sauna.ratings.review_count}件)</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>📞 電話</InfoLabel>
                  <InfoValue>{sauna.contact.phone}</InfoValue>
                </InfoRow>
              </SaunaInfo>

              <SectionTitle>🌡️ サウナ室</SectionTitle>
              <FacilitiesList>
                {sauna.facilities.sauna_rooms.map((room, index) => (
                  <FacilityItem key={index}>
                    <FacilityName>{room.name}</FacilityName>
                    <FacilityTemp>{room.temperature}℃</FacilityTemp>
                  </FacilityItem>
                ))}
              </FacilitiesList>

              <SectionTitle>❄️ 水風呂</SectionTitle>
              <FacilitiesList>
                {sauna.facilities.cold_baths.map((bath, index) => (
                  <FacilityItem key={index}>
                    <FacilityName>{bath.name}</FacilityName>
                    <FacilityTemp>{bath.temperature}℃</FacilityTemp>
                  </FacilityItem>
                ))}
              </FacilitiesList>

              <SectionTitle>🛁 設備・アメニティ</SectionTitle>
              <AmenitiesList>
                {sauna.amenities.map((amenity, index) => (
                  <AmenityTag key={index}>{amenity}</AmenityTag>
                ))}
              </AmenitiesList>
            </SaunaDetails>
          ) : (
            <RestaurantDetails>
              <RestaurantCount>{restaurants.length}件のレストラン</RestaurantCount>
              <RestaurantList>
                {restaurants.map(restaurant => (
                  <RestaurantItem key={restaurant.id} onClick={() => onRestaurantClick(restaurant)}>
                    <RestaurantHeader>
                      <RestaurantName>{restaurant.name}</RestaurantName>
                      <RestaurantRight>
                        <Rating>⭐ {restaurant.ratings.overall.toFixed(1)}</Rating>
                        <Distance>🚶 {Math.round(restaurant.distance_from_sauna)}m</Distance>
                      </RestaurantRight>
                    </RestaurantHeader>
                    
                    <CuisineType>🍽️ {restaurant.cuisine_type}</CuisineType>
                    <Address>📍 {restaurant.address}</Address>
                    
                    <MenuHighlights>
                      {restaurant.menu_highlights.slice(0, 3).map((item, index) => (
                        <MenuItem key={index}>{item}</MenuItem>
                      ))}
                      {restaurant.menu_highlights.length > 3 && (
                        <MoreItems>+{restaurant.menu_highlights.length - 3}品</MoreItems>
                      )}
                    </MenuHighlights>
                    
                    <Features>
                      {restaurant.special_features.slice(0, 2).map((feature, index) => (
                        <Feature key={index}>{feature}</Feature>
                      ))}
                    </Features>
                    
                    <RestaurantFooter>
                      <PriceRange>{restaurant.price_range}</PriceRange>
                      <ReviewCount>{restaurant.ratings.review_count}件のレビュー</ReviewCount>
                    </RestaurantFooter>
                  </RestaurantItem>
                ))}
              </RestaurantList>
            </RestaurantDetails>
          )}
        </Content>
      </Modal>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const Modal = styled.div`
  background: white;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
  background: #2563eb;
`;

const TabContainer = styled.div`
  display: flex;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
`;

const TabButton = styled.button<{ active: boolean }>`
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: ${props => props.active ? '#2563eb' : 'transparent'};
  color: ${props => props.active ? 'white' : '#64748b'};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.active ? '#1d4ed8' : '#e2e8f0'};
  }
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: white;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: white;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Content = styled.div`
  padding: 20px 24px;
  max-height: calc(80vh - 140px);
  overflow-y: auto;
`;

const SaunaDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SaunaInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const InfoLabel = styled.div`
  min-width: 80px;
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
`;

const InfoValue = styled.div`
  font-size: 14px;
  color: #374151;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1e40af;
  margin: 16px 0 8px 0;
`;

const FacilitiesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FacilityItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
`;

const FacilityName = styled.div`
  font-size: 14px;
  color: #374151;
`;

const FacilityTemp = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #2563eb;
`;

const AmenitiesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const AmenityTag = styled.span`
  background: #dbeafe;
  color: #2563eb;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
`;

const RestaurantDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const RestaurantCount = styled.div`
  font-size: 14px;
  color: #64748b;
  margin-bottom: 16px;
`;

const RestaurantList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const RestaurantItem = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #2563eb;
    box-shadow: 0 4px 8px rgba(37, 99, 235, 0.1);
  }
`;

const RestaurantHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 8px;
`;

const RestaurantName = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e40af;
`;

const RestaurantRight = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const Rating = styled.div`
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
`;

const Distance = styled.div`
  background: #dbeafe;
  color: #2563eb;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
`;

const CuisineType = styled.div`
  color: #64748b;
  font-size: 13px;
  margin-bottom: 6px;
`;

const Address = styled.div`
  color: #64748b;
  font-size: 12px;
  margin-bottom: 12px;
`;

const MenuHighlights = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
`;

const MenuItem = styled.span`
  background: #fef3c7;
  color: #92400e;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
`;

const MoreItems = styled.span`
  background: #f1f5f9;
  color: #64748b;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
`;

const Features = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
`;

const Feature = styled.span`
  background: #dcfce7;
  color: #166534;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
`;

const RestaurantFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid #f1f5f9;
`;

const PriceRange = styled.div`
  color: #059669;
  font-size: 12px;
  font-weight: 600;
`;

const ReviewCount = styled.div`
  color: #94a3b8;
  font-size: 11px;
`;