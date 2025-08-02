import React, { useState } from 'react';
import styled from 'styled-components';
import SearchForm from './components/SearchForm';
import SaunaCard from './components/SaunaCard';
import RestaurantCard from './components/RestaurantCard';
import { mockSaunas, mockRestaurants } from './services/mockData';
import { Sauna, Restaurant } from './types';

const App: React.FC = () => {
  const [filteredSaunas, setFilteredSaunas] = useState<Sauna[]>(mockSaunas);
  const [selectedSauna, setSelectedSauna] = useState<Sauna | null>(null);
  const [nearbyRestaurants, setNearbyRestaurants] = useState<Restaurant[]>([]);

  const handleSearch = (filters: any) => {
    let filtered = mockSaunas;

    if (filters.location) {
      filtered = filtered.filter(sauna => 
        sauna.name.toLowerCase().includes(filters.location.toLowerCase()) ||
        sauna.address.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.sauna_temp) {
      filtered = filtered.filter(sauna => 
        sauna.facilities.sauna_rooms.some(room => room.temperature >= filters.sauna_temp)
      );
    }

    if (filters.cold_bath_temp) {
      filtered = filtered.filter(sauna => 
        sauna.facilities.cold_baths.some(bath => bath.temperature <= filters.cold_bath_temp)
      );
    }

    if (filters.max_price) {
      filtered = filtered.filter(sauna => sauna.pricing.adult <= filters.max_price);
    }

    setFilteredSaunas(filtered);
    setSelectedSauna(null);
    setNearbyRestaurants([]);
  };

  const handleSaunaClick = (sauna: Sauna) => {
    setSelectedSauna(sauna);
    
    const restaurants = mockRestaurants.filter(restaurant => {
      const saunaLat = sauna.latitude;
      const saunaLng = sauna.longitude;
      const restLat = restaurant.latitude;
      const restLng = restaurant.longitude;
      
      const distance = Math.sqrt(
        Math.pow(saunaLat - restLat, 2) + Math.pow(saunaLng - restLng, 2)
      ) * 111000;
      
      return distance <= 2000;
    });
    
    setNearbyRestaurants(restaurants);
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    alert(`${restaurant.name}の詳細画面（未実装）`);
  };

  return (
    <AppContainer>
      <Header>
        <Title>🧖‍♂️ サウナ検索アプリ</Title>
        <Subtitle>水風呂の温度やサウナ室の温度で検索して、近くの美味しいお店も見つけよう</Subtitle>
      </Header>

      <SearchForm onSearch={handleSearch} />

      <MainContent>
        <SaunaSection>
          <SectionTitle>
            サウナ施設 ({filteredSaunas.length}件)
          </SectionTitle>
          <SaunaGrid>
            {filteredSaunas.map(sauna => (
              <SaunaCard
                key={sauna.id}
                sauna={sauna}
                onClick={() => handleSaunaClick(sauna)}
              />
            ))}
          </SaunaGrid>
        </SaunaSection>

        {selectedSauna && nearbyRestaurants.length > 0 && (
          <RestaurantSection>
            <SectionTitle>
              🍴 {selectedSauna.name} 周辺のおすすめグルメ ({nearbyRestaurants.length}件)
            </SectionTitle>
            <RestaurantGrid>
              {nearbyRestaurants.map(restaurant => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  onClick={() => handleRestaurantClick(restaurant)}
                />
              ))}
            </RestaurantGrid>
          </RestaurantSection>
        )}
      </MainContent>
    </AppContainer>
  );
};

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 32px;
`;

const Title = styled.h1`
  color: white;
  font-size: 36px;
  margin: 0 0 8px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 16px;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
`;

const SaunaSection = styled.section`
  margin-bottom: 40px;
`;

const RestaurantSection = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  color: white;
  font-size: 24px;
  margin: 0 0 20px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const SaunaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
`;

const RestaurantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

export default App;