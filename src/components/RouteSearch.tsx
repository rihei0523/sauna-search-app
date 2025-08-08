import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Route, 
  RouteSearchRequest, 
  RouteSearchResponse, 
  RouteSegment, 
  CarPositionOptimization 
} from '../types/trainRoute';
import { StationSuggest } from './StationSuggest';
import { StationData, getStationByName, stationDatabase } from '../services/stationData';
import { routeEngine } from '../services/routeEngine';

export const RouteSearch: React.FC = () => {
  const [searchRequest, setSearchRequest] = useState<RouteSearchRequest>({
    from: '',
    to: '',
    searchType: 'departure',
    useExpress: true,
    maxTransfers: 3
  });
  
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [fromStation, setFromStation] = useState<StationData | null>(null);
  const [toStation, setToStation] = useState<StationData | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (field: keyof RouteSearchRequest, value: any) => {
    setSearchRequest(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = async () => {
    if (!fromStation || !toStation) {
      setError('出発地と目的地を正しい駅名で入力してください');
      return;
    }

    if (fromStation.id === toStation.id) {
      setError('出発地と目的地が同じです');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 新しいルート検索エンジンを使用
      const foundRoutes = routeEngine.searchRoutes(fromStation.id, toStation.id);
      if (foundRoutes.length === 0) {
        setError('指定された区間のルートが見つかりませんでした');
      } else {
        setRoutes(foundRoutes);
      }
    } catch (err) {
      setError('ルート検索に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapLocations = () => {
    const tempStation = fromStation;
    setFromStation(toStation);
    setToStation(tempStation);
    
    setSearchRequest(prev => ({
      ...prev,
      from: toStation?.name || '',
      to: fromStation?.name || ''
    }));
  };

  const handleFromStationChange = (value: string, station?: StationData) => {
    setSearchRequest(prev => ({ ...prev, from: value }));
    setFromStation(station || null);
  };

  const handleToStationChange = (value: string, station?: StationData) => {
    setSearchRequest(prev => ({ ...prev, to: value }));
    setToStation(station || null);
  };

  const getCurrentLocationString = () => {
    const now = new Date();
    return now.toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short'
    });
  };

  return (
    <Container>
      <SearchSection>
        <SearchHeader>
          <SearchTitle>🚃 ルート検索</SearchTitle>
          <CurrentTime>{getCurrentLocationString()}</CurrentTime>
        </SearchHeader>

        <SearchForm>
          <InputGroup>
            <StationSuggest
              label="出発地"
              value={searchRequest.from}
              onChange={handleFromStationChange}
              placeholder="駅名を入力 (例: 新宿)"
            />
            {fromStation && (
              <StationInfo>
                <StationDetail>
                  📍 {fromStation.prefecture} • {fromStation.company}
                </StationDetail>
                <StationLines>
                  {fromStation.lines.slice(0, 3).join(', ')}
                  {fromStation.lines.length > 3 && ` 他${fromStation.lines.length - 3}路線`}
                </StationLines>
              </StationInfo>
            )}
          </InputGroup>

          <SwapButton onClick={handleSwapLocations}>
            🔄
          </SwapButton>

          <InputGroup>
            <StationSuggest
              label="目的地"
              value={searchRequest.to}
              onChange={handleToStationChange}
              placeholder="駅名を入力 (例: 東京)"
            />
            {toStation && (
              <StationInfo>
                <StationDetail>
                  📍 {toStation.prefecture} • {toStation.company}
                </StationDetail>
                <StationLines>
                  {toStation.lines.slice(0, 3).join(', ')}
                  {toStation.lines.length > 3 && ` 他${toStation.lines.length - 3}路線`}
                </StationLines>
              </StationInfo>
            )}
          </InputGroup>

          <OptionsRow>
            <OptionGroup>
              <Label>検索タイプ</Label>
              <Select
                value={searchRequest.searchType}
                onChange={(e) => handleInputChange('searchType', e.target.value)}
              >
                <option value="departure">出発時刻指定</option>
                <option value="arrival">到着時刻指定</option>
                <option value="first">始発</option>
                <option value="last">終電</option>
              </Select>
            </OptionGroup>

            <OptionGroup>
              <Label>最大乗り換え</Label>
              <Select
                value={searchRequest.maxTransfers}
                onChange={(e) => handleInputChange('maxTransfers', parseInt(e.target.value))}
              >
                <option value={0}>乗り換えなし</option>
                <option value={1}>1回</option>
                <option value={2}>2回</option>
                <option value={3}>3回</option>
                <option value={4}>4回以上</option>
              </Select>
            </OptionGroup>
          </OptionsRow>

          <CheckboxGroup>
            <CheckboxLabel>
              <Checkbox
                type="checkbox"
                checked={searchRequest.useExpress}
                onChange={(e) => handleInputChange('useExpress', e.target.checked)}
              />
              特急・急行を利用する
            </CheckboxLabel>
          </CheckboxGroup>

          <SearchButton onClick={handleSearch} disabled={loading}>
            {loading ? '検索中...' : '🔍 ルートを検索'}
          </SearchButton>
        </SearchForm>

        {error && <ErrorMessage>{error}</ErrorMessage>}
      </SearchSection>

      <ResultsSection>
        {routes.length > 0 && (
          <>
            <ResultsHeader>
              <ResultsTitle>検索結果 ({routes.length}件)</ResultsTitle>
            </ResultsHeader>

            <RouteList>
              {routes.map((route, index) => (
                <RouteItem 
                  key={route.id}
                  onClick={() => setSelectedRoute(route)}
                  selected={selectedRoute?.id === route.id}
                >
                  <RouteRank>{index + 1}</RouteRank>
                  <RouteDetails>
                    <RouteSummary>
                      <RouteTime>
                        {formatTime(route.segments[0]?.departureTime)} → {' '}
                        {formatTime(route.segments[route.segments.length - 1]?.arrivalTime)}
                      </RouteTime>
                      <RouteDuration>{route.totalDuration}分</RouteDuration>
                      <RouteCost>¥{route.totalCost}</RouteCost>
                    </RouteSummary>
                    <RouteTransfers>
                      乗り換え {route.transferCount}回
                    </RouteTransfers>
                  </RouteDetails>
                  <RouteArrow>▶</RouteArrow>
                </RouteItem>
              ))}
            </RouteList>
          </>
        )}

        {selectedRoute && (
          <RouteDetails>
            <DetailHeader>
              <DetailTitle>🗺️ 詳細ルート</DetailTitle>
              <CloseButton onClick={() => setSelectedRoute(null)}>✕</CloseButton>
            </DetailHeader>

            <SegmentList>
              {selectedRoute.segments.map((segment, index) => (
                <SegmentItem key={segment.id}>
                  <SegmentHeader>
                    <StationName>{segment.from.name}</StationName>
                    <SegmentTime>{formatTime(segment.departureTime)}</SegmentTime>
                  </SegmentHeader>

                  <SegmentBody>
                    <LineInfo>
                      <LineName style={{ color: segment.line.color }}>
                        {segment.line.name}
                      </LineName>
                      <TrainType>{segment.trainType}</TrainType>
                    </LineInfo>

                    {segment.recommendedCar && (
                      <CarRecommendation>
                        🚃 推奨車両: {segment.recommendedCar}号車
                        {segment.transferInfo && (
                          <TransferTip>
                            (次の乗り換えに便利)
                          </TransferTip>
                        )}
                        {segment.exitInfo && (
                          <ExitTip>
                            (出口 {segment.exitInfo.recommendedExit} に近い)
                          </ExitTip>
                        )}
                      </CarRecommendation>
                    )}
                  </SegmentBody>

                  <SegmentFooter>
                    <StationName>{segment.to.name}</StationName>
                    <SegmentTime>{formatTime(segment.arrivalTime)}</SegmentTime>
                  </SegmentFooter>

                  {index < selectedRoute.segments.length - 1 && (
                    <TransferInfo>
                      🚶‍♂️ 乗り換え {segment.transferInfo?.walkingTime || 3}分
                    </TransferInfo>
                  )}
                </SegmentItem>
              ))}
            </SegmentList>
          </RouteDetails>
        )}
      </ResultsSection>
    </Container>
  );
};



const formatTime = (timeString: string) => {
  return timeString;
};

// Styled Components
const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SearchSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SearchHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SearchTitle = styled.h2`
  color: #1e40af;
  font-size: 20px;
  margin: 0;
  font-weight: 600;
`;

const CurrentTime = styled.div`
  color: #64748b;
  font-size: 14px;
`;

const SearchForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: #374151;
  font-size: 14px;
  font-weight: 500;
`;

const LocationInput = styled.div`
  position: relative;
`;

const StationInfo = styled.div`
  margin-top: 8px;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 6px;
  border-left: 3px solid #2563eb;
`;

const StationDetail = styled.div`
  color: #6b7280;
  font-size: 12px;
  margin-bottom: 2px;
`;

const StationLines = styled.div`
  color: #374151;
  font-size: 13px;
  font-weight: 500;
`;

const SwapButton = styled.button`
  align-self: center;
  width: 40px;
  height: 40px;
  border: 2px solid #e5e7eb;
  border-radius: 50%;
  background: white;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #2563eb;
    background: #f8fafc;
  }
`;

const OptionsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const OptionGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Select = styled.select`
  padding: 8px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #374151;
  font-size: 14px;
  cursor: pointer;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
`;

const SearchButton = styled.button`
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background: #1d4ed8;
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  background: #fef2f2;
  color: #dc2626;
  padding: 12px 16px;
  border-radius: 8px;
  border-left: 4px solid #dc2626;
  font-size: 14px;
`;

const ResultsSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ResultsHeader = styled.div`
  margin-bottom: 20px;
`;

const ResultsTitle = styled.h3`
  color: #1e40af;
  font-size: 18px;
  margin: 0;
  font-weight: 600;
`;

const RouteList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
`;

const RouteItem = styled.div<{ selected: boolean }>`
  display: flex;
  align-items: center;
  padding: 16px;
  border: 2px solid ${props => props.selected ? '#2563eb' : '#e5e7eb'};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  background: ${props => props.selected ? '#f0f9ff' : 'white'};

  &:hover {
    border-color: #2563eb;
    box-shadow: 0 2px 4px rgba(37, 99, 235, 0.1);
  }
`;

const RouteRank = styled.div`
  width: 32px;
  height: 32px;
  background: #2563eb;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  margin-right: 16px;
`;

const RouteDetails = styled.div`
  flex: 1;
`;

const RouteSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 4px;
`;

const RouteTime = styled.div`
  font-weight: 600;
  color: #1f2937;
`;

const RouteDuration = styled.div`
  color: #059669;
  font-weight: 500;
`;

const RouteCost = styled.div`
  color: #dc2626;
  font-weight: 500;
`;

const RouteTransfers = styled.div`
  color: #6b7280;
  font-size: 14px;
`;

const RouteArrow = styled.div`
  color: #9ca3af;
  font-size: 12px;
`;

const DetailHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
`;

const DetailTitle = styled.h4`
  color: #1e40af;
  font-size: 16px;
  margin: 0;
  font-weight: 600;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #6b7280;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;

  &:hover {
    color: #374151;
  }
`;

const SegmentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SegmentItem = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  background: #fafbfc;
`;

const SegmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const SegmentBody = styled.div`
  margin: 12px 0;
`;

const SegmentFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
`;

const StationName = styled.div`
  font-weight: 600;
  color: #1f2937;
`;

const SegmentTime = styled.div`
  color: #2563eb;
  font-weight: 500;
  font-size: 14px;
`;

const LineInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;

const LineName = styled.div`
  font-weight: 600;
  font-size: 16px;
`;

const TrainType = styled.div`
  background: #f3f4f6;
  color: #6b7280;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const CarRecommendation = styled.div`
  background: #f0f9ff;
  color: #0369a1;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  border-left: 3px solid #0ea5e9;
`;

const TransferTip = styled.span`
  color: #059669;
  font-size: 12px;
  margin-left: 8px;
`;

const ExitTip = styled.span`
  color: #dc2626;
  font-size: 12px;
  margin-left: 8px;
`;

const TransferInfo = styled.div`
  text-align: center;
  color: #6b7280;
  font-size: 14px;
  margin: 8px 0;
  padding: 8px;
  background: #f9fafb;
  border-radius: 6px;
`;

export default RouteSearch;