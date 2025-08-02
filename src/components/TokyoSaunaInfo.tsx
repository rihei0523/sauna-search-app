import React from 'react';
import styled from 'styled-components';

interface TokyoSaunaInfoProps {
  isVisible: boolean;
}

export const TokyoSaunaInfo: React.FC<TokyoSaunaInfoProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  const tokyoStats = {
    totalSaunas: 8,
    averagePrice: 1597,
    averageRating: 4.3,
    priceRange: { min: 1200, max: 2988 },
    temperatureRange: { sauna: { min: 85, max: 100 }, cold: { min: 12, max: 19 } }
  };

  const topRatedSaunas = [
    { name: 'サウナ&ホテル かるまる', rating: 4.9, area: '池袋' },
    { name: 'サウナイキタイ', rating: 4.8, area: '新宿' },
    { name: 'サウナセンター大泉', rating: 4.6, area: '練馬' }
  ];

  const areaDistribution = [
    { area: '池袋', count: 1, icon: '🏢' },
    { area: '新宿', count: 1, icon: '🌃' },
    { area: '渋谷', count: 1, icon: '🎯' },
    { area: '上野', count: 1, icon: '🏛️' },
    { area: 'お台場', count: 1, icon: '🎡' },
    { area: '練馬', count: 1, icon: '🏘️' },
    { area: '多摩', count: 1, icon: '🌳' },
    { area: '茅場町', count: 1, icon: '💼' }
  ];

  return (
    <InfoContainer>
      <Header>
        <Title>🗼 東京都サウナガイド</Title>
        <Subtitle>都内の厳選サウナ施設 {tokyoStats.totalSaunas}施設をご紹介</Subtitle>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatNumber>{tokyoStats.totalSaunas}</StatNumber>
          <StatLabel>施設数</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>¥{tokyoStats.averagePrice.toLocaleString()}</StatNumber>
          <StatLabel>平均料金</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{tokyoStats.averageRating}</StatNumber>
          <StatLabel>平均評価</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{tokyoStats.temperatureRange.sauna.max}°C</StatNumber>
          <StatLabel>最高サウナ温度</StatLabel>
        </StatCard>
      </StatsGrid>

      <Section>
        <SectionTitle>🏆 高評価サウナ TOP3</SectionTitle>
        <TopSaunasList>
          {topRatedSaunas.map((sauna, index) => (
            <TopSaunaItem key={index}>
              <Rank>{index + 1}</Rank>
              <SaunaInfo>
                <SaunaName>{sauna.name}</SaunaName>
                <SaunaDetails>
                  <span>{sauna.area}</span>
                  <Rating>⭐ {sauna.rating}</Rating>
                </SaunaDetails>
              </SaunaInfo>
            </TopSaunaItem>
          ))}
        </TopSaunasList>
      </Section>

      <Section>
        <SectionTitle>📍 エリア別分布</SectionTitle>
        <AreaGrid>
          {areaDistribution.map((area, index) => (
            <AreaCard key={index}>
              <AreaIcon>{area.icon}</AreaIcon>
              <AreaName>{area.area}</AreaName>
              <AreaCount>{area.count}施設</AreaCount>
            </AreaCard>
          ))}
        </AreaGrid>
      </Section>

      <Section>
        <SectionTitle>💡 東京サウナの特徴</SectionTitle>
        <FeatureList>
          <FeatureItem>
            <FeatureIcon>🕐</FeatureIcon>
            <FeatureText>24時間営業の施設が多数（かるまる、サウナイキタイ、ダンディなど）</FeatureText>
          </FeatureItem>
          <FeatureItem>
            <FeatureIcon>🏨</FeatureIcon>
            <FeatureText>宿泊可能なサウナ施設で深夜も安心</FeatureText>
          </FeatureItem>
          <FeatureItem>
            <FeatureIcon>❄️</FeatureIcon>
            <FeatureText>極冷水風呂（12°C～19°C）で最高のととのい体験</FeatureText>
          </FeatureItem>
          <FeatureItem>
            <FeatureIcon>🚇</FeatureIcon>
            <FeatureText>主要駅から徒歩圏内でアクセス抜群</FeatureText>
          </FeatureItem>
        </FeatureList>
      </Section>

      <PriceRangeSection>
        <SectionTitle>💰 料金帯別サウナ</SectionTitle>
        <PriceRangeGrid>
          <PriceRangeCard>
            <PriceRange>¥1,200-1,500</PriceRange>
            <PriceLabel>リーズナブル</PriceLabel>
            <PriceExamples>サウナセンター大泉、サウナイキタイ</PriceExamples>
          </PriceRangeCard>
          <PriceRangeCard>
            <PriceRange>¥1,500-2,000</PriceRange>
            <PriceLabel>スタンダード</PriceLabel>
            <PriceExamples>ニューウイング、アクアイグニス多摩</PriceExamples>
          </PriceRangeCard>
          <PriceRangeCard>
            <PriceRange>¥2,000+</PriceRange>
            <PriceLabel>プレミアム</PriceLabel>
            <PriceExamples>大江戸温泉物語、かるまる</PriceExamples>
          </PriceRangeCard>
        </PriceRangeGrid>
      </PriceRangeSection>
    </InfoContainer>
  );
};

const InfoContainer = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 32px;
  margin: 24px 0;
  color: white;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 32px;
`;

const Title = styled.h2`
  font-size: 32px;
  margin: 0 0 8px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  font-size: 18px;
  margin: 0;
  opacity: 0.9;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const StatNumber = styled.div`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  opacity: 0.8;
`;

const Section = styled.div`
  margin-bottom: 32px;
`;

const SectionTitle = styled.h3`
  font-size: 24px;
  margin: 0 0 16px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const TopSaunasList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TopSaunaItem = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const Rank = styled.div`
  background: rgba(255, 255, 255, 0.2);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  margin-right: 16px;
`;

const SaunaInfo = styled.div`
  flex: 1;
`;

const SaunaName = styled.div`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
`;

const SaunaDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  opacity: 0.9;
`;

const Rating = styled.span`
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 8px;
  border-radius: 6px;
`;

const AreaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
`;

const AreaCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const AreaIcon = styled.div`
  font-size: 24px;
  margin-bottom: 8px;
`;

const AreaName = styled.div`
  font-weight: 600;
  margin-bottom: 4px;
`;

const AreaCount = styled.div`
  font-size: 12px;
  opacity: 0.8;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const FeatureIcon = styled.div`
  font-size: 20px;
  margin-right: 12px;
`;

const FeatureText = styled.div`
  flex: 1;
  font-size: 16px;
`;

const PriceRangeSection = styled.div`
  margin-bottom: 0;
`;

const PriceRangeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
`;

const PriceRangeCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const PriceRange = styled.div`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const PriceLabel = styled.div`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  opacity: 0.9;
`;

const PriceExamples = styled.div`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.4;
`;