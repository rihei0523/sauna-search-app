import { StationData, stationDatabase } from './stationData';
import { Route, RouteSegment } from '../types/trainRoute';

// 駅間の接続情報
interface StationConnection {
  fromStationId: string;
  toStationId: string;
  line: string;
  duration: number; // 分
  distance: number; // km
  fare: number; // 円
}

// 路線ネットワークデータ（実際の首都圏路線網を簡略化）
const stationConnections: StationConnection[] = [
  // JR山手線（時計回り）
  { fromStationId: 'tokyo', toStationId: 'yurakucho', line: 'JR山手線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'yurakucho', toStationId: 'shimbashi', line: 'JR山手線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'shimbashi', toStationId: 'shinagawa', line: 'JR山手線', duration: 3, distance: 2.2, fare: 140 },
  { fromStationId: 'shinagawa', toStationId: 'osaki', line: 'JR山手線', duration: 3, distance: 2.0, fare: 140 },
  { fromStationId: 'osaki', toStationId: 'gotanda', line: 'JR山手線', duration: 2, distance: 1.6, fare: 140 },
  { fromStationId: 'gotanda', toStationId: 'meguro', line: 'JR山手線', duration: 2, distance: 1.3, fare: 140 },
  { fromStationId: 'meguro', toStationId: 'ebisu', line: 'JR山手線', duration: 2, distance: 1.5, fare: 140 },
  { fromStationId: 'ebisu', toStationId: 'shibuya', line: 'JR山手線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'shibuya', toStationId: 'harajuku', line: 'JR山手線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'harajuku', toStationId: 'yoyogi', line: 'JR山手線', duration: 2, distance: 0.7, fare: 140 },
  { fromStationId: 'yoyogi', toStationId: 'shinjuku', line: 'JR山手線', duration: 2, distance: 0.7, fare: 140 },
  { fromStationId: 'shinjuku', toStationId: 'shin-okubo', line: 'JR山手線', duration: 2, distance: 1.3, fare: 140 },
  { fromStationId: 'shin-okubo', toStationId: 'takadanobaba', line: 'JR山手線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'takadanobaba', toStationId: 'ikebukuro', line: 'JR山手線', duration: 3, distance: 1.8, fare: 140 },
  { fromStationId: 'ikebukuro', toStationId: 'otsuka', line: 'JR山手線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'otsuka', toStationId: 'sugamo', line: 'JR山手線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'sugamo', toStationId: 'komagome', line: 'JR山手線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'komagome', toStationId: 'nippori', line: 'JR山手線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'nippori', toStationId: 'ueno', line: 'JR山手線', duration: 3, distance: 2.2, fare: 140 },
  { fromStationId: 'ueno', toStationId: 'akihabara', line: 'JR山手線', duration: 3, distance: 1.4, fare: 140 },
  { fromStationId: 'akihabara', toStationId: 'kanda', line: 'JR山手線', duration: 2, distance: 1.3, fare: 140 },
  { fromStationId: 'kanda', toStationId: 'tokyo', line: 'JR山手線', duration: 2, distance: 1.3, fare: 140 },

  // JR中央線
  { fromStationId: 'tokyo', toStationId: 'kanda', line: 'JR中央線', duration: 2, distance: 1.3, fare: 140 },
  { fromStationId: 'kanda', toStationId: 'ochanomizu', line: 'JR中央線', duration: 2, distance: 0.8, fare: 140 },
  { fromStationId: 'ochanomizu', toStationId: 'suidobashi', line: 'JR中央線', duration: 2, distance: 0.6, fare: 140 },
  { fromStationId: 'suidobashi', toStationId: 'iidabashi', line: 'JR中央線', duration: 2, distance: 0.9, fare: 140 },
  { fromStationId: 'iidabashi', toStationId: 'ichigaya', line: 'JR中央線', duration: 2, distance: 0.9, fare: 140 },
  { fromStationId: 'ichigaya', toStationId: 'yotsuya', line: 'JR中央線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'yotsuya', toStationId: 'shinjuku', line: 'JR中央線', duration: 4, distance: 3.1, fare: 140 },
  { fromStationId: 'shinjuku', toStationId: 'yoyogi', line: 'JR中央線', duration: 2, distance: 0.7, fare: 140 },
  { fromStationId: 'yoyogi', toStationId: 'nakano', line: 'JR中央線', duration: 4, distance: 2.9, fare: 140 },
  { fromStationId: 'nakano', toStationId: 'koenji', line: 'JR中央線', duration: 2, distance: 1.7, fare: 140 },
  { fromStationId: 'koenji', toStationId: 'asagaya', line: 'JR中央線', duration: 2, distance: 1.2, fare: 140 },
  { fromStationId: 'asagaya', toStationId: 'ogikubo', line: 'JR中央線', duration: 2, distance: 1.4, fare: 140 },
  { fromStationId: 'ogikubo', toStationId: 'nishi-ogikubo', line: 'JR中央線', duration: 2, distance: 1.0, fare: 140 },
  { fromStationId: 'nishi-ogikubo', toStationId: 'mitaka', line: 'JR中央線', duration: 3, distance: 2.0, fare: 160 },
  { fromStationId: 'mitaka', toStationId: 'musashi-koganei', line: 'JR中央線', duration: 4, distance: 3.4, fare: 160 },
  { fromStationId: 'musashi-koganei', toStationId: 'kokubunji', line: 'JR中央線', duration: 3, distance: 2.3, fare: 160 },
  { fromStationId: 'kokubunji', toStationId: 'kunitachi', line: 'JR中央線', duration: 3, distance: 2.3, fare: 160 },
  { fromStationId: 'kunitachi', toStationId: 'tachikawa', line: 'JR中央線', duration: 3, distance: 2.5, fare: 160 },
  { fromStationId: 'tachikawa', toStationId: 'hachioji', line: 'JR中央線', duration: 8, distance: 10.2, fare: 200 },

  // 東京メトロ東西線
  { fromStationId: 'nakano', toStationId: 'ochiai', line: '東京メトロ東西線', duration: 2, distance: 1.2, fare: 170 },
  { fromStationId: 'ochiai', toStationId: 'takadanobaba', line: '東京メトロ東西線', duration: 3, distance: 2.1, fare: 170 },
  { fromStationId: 'takadanobaba', toStationId: 'waseda', line: '東京メトロ東西線', duration: 3, distance: 1.6, fare: 170 },
  { fromStationId: 'waseda', toStationId: 'kagurazaka', line: '東京メトロ東西線', duration: 2, distance: 1.0, fare: 170 },
  { fromStationId: 'kagurazaka', toStationId: 'iidabashi', line: '東京メトロ東西線', duration: 2, distance: 0.8, fare: 170 },
  { fromStationId: 'iidabashi', toStationId: 'kudanshita', line: '東京メトロ東西線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'kudanshita', toStationId: 'takebashi', line: '東京メトロ東西線', duration: 1, distance: 0.4, fare: 170 },
  { fromStationId: 'takebashi', toStationId: 'otemachi', line: '東京メトロ東西線', duration: 2, distance: 0.8, fare: 170 },
  { fromStationId: 'otemachi', toStationId: 'nihombashi', line: '東京メトロ東西線', duration: 2, distance: 0.8, fare: 170 },
  { fromStationId: 'nihombashi', toStationId: 'kayabacho', line: '東京メトロ東西線', duration: 2, distance: 0.5, fare: 170 },
  { fromStationId: 'kayabacho', toStationId: 'monzen-nakacho', line: '東京メトロ東西線', duration: 2, distance: 1.3, fare: 170 },
  { fromStationId: 'monzen-nakacho', toStationId: 'kiba', line: '東京メトロ東西線', duration: 2, distance: 1.1, fare: 170 },
  { fromStationId: 'kiba', toStationId: 'toyocho', line: '東京メトロ東西線', duration: 2, distance: 1.4, fare: 170 },
  { fromStationId: 'toyocho', toStationId: 'minami-sunamachi', line: '東京メトロ東西線', duration: 2, distance: 1.6, fare: 170 },
  { fromStationId: 'minami-sunamachi', toStationId: 'nishi-kasai', line: '東京メトロ東西線', duration: 2, distance: 1.9, fare: 170 },
  { fromStationId: 'nishi-kasai', toStationId: 'kasai', line: '東京メトロ東西線', duration: 2, distance: 1.4, fare: 170 },
  { fromStationId: 'kasai', toStationId: 'urayasu', line: '東京メトロ東西線', duration: 3, distance: 2.9, fare: 170 },
  { fromStationId: 'urayasu', toStationId: 'minami-gyotoku', line: '東京メトロ東西線', duration: 3, distance: 2.8, fare: 170 },

  // 東京メトロ銀座線
  { fromStationId: 'asakusa', toStationId: 'tawaramachi', line: '東京メトロ銀座線', duration: 2, distance: 0.8, fare: 170 },
  { fromStationId: 'tawaramachi', toStationId: 'inaricho', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'inaricho', toStationId: 'ueno', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'ueno', toStationId: 'suehirocho', line: '東京メトロ銀座線', duration: 2, distance: 0.8, fare: 170 },
  { fromStationId: 'suehirocho', toStationId: 'akihabara', line: '東京メトロ銀座線', duration: 2, distance: 0.6, fare: 170 },
  { fromStationId: 'akihabara', toStationId: 'kanda', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'kanda', toStationId: 'mitsukoshimae', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'mitsukoshimae', toStationId: 'nihombashi', line: '東京メトロ銀座線', duration: 1, distance: 0.3, fare: 170 },
  { fromStationId: 'nihombashi', toStationId: 'kyoboshi', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'kyoboshi', toStationId: 'ginza', line: '東京メトロ銀座線', duration: 2, distance: 0.7, fare: 170 },
  { fromStationId: 'ginza', toStationId: 'shimbashi', line: '東京メトロ銀座線', duration: 2, distance: 0.9, fare: 170 },
  { fromStationId: 'shimbashi', toStationId: 'toranomon', line: '東京メトロ銀座線', duration: 2, distance: 1.2, fare: 170 },
  { fromStationId: 'toranomon', toStationId: 'tameike-sanno', line: '東京メトロ銀座線', duration: 2, distance: 0.6, fare: 170 },
  { fromStationId: 'tameike-sanno', toStationId: 'akasaka-mitsuke', line: '東京メトロ銀座線', duration: 2, distance: 0.9, fare: 170 },
  { fromStationId: 'akasaka-mitsuke', toStationId: 'omotesando', line: '東京メトロ銀座線', duration: 3, distance: 1.3, fare: 170 },
  { fromStationId: 'omotesando', toStationId: 'shibuya', line: '東京メトロ銀座線', duration: 2, distance: 1.3, fare: 170 },

  // 主要駅間の乗り換え接続（徒歩）
  { fromStationId: 'shinjuku', toStationId: 'shinjuku-sanchome', line: '徒歩', duration: 3, distance: 0.2, fare: 0 },
  { fromStationId: 'ginza', toStationId: 'yurakucho', line: '徒歩', duration: 2, distance: 0.3, fare: 0 },
  { fromStationId: 'otemachi', toStationId: 'tokyo', line: '徒歩', duration: 3, distance: 0.5, fare: 0 },
  { fromStationId: 'hibiya', toStationId: 'yurakucho', line: '徒歩', duration: 2, distance: 0.2, fare: 0 },
  { fromStationId: 'kasumigaseki', toStationId: 'hibiya', line: '徒歩', duration: 2, distance: 0.3, fare: 0 },
  { fromStationId: 'omotesando', toStationId: 'meiji-jingumae', line: '徒歩', duration: 2, distance: 0.1, fare: 0 },

  // JR総武線
  { fromStationId: 'tokyo', toStationId: 'shimbashi', line: 'JR東海道線', duration: 3, distance: 2.2, fare: 140 },
  { fromStationId: 'shimbashi', toStationId: 'shinagawa', line: 'JR東海道線', duration: 4, distance: 3.1, fare: 140 },
  { fromStationId: 'shinagawa', toStationId: 'kawasaki', line: 'JR東海道線', duration: 7, distance: 7.1, fare: 160 },
  { fromStationId: 'kawasaki', toStationId: 'yokohama', line: 'JR東海道線', duration: 7, distance: 7.1, fare: 160 },

  // 東急東横線
  { fromStationId: 'shibuya', toStationId: 'nakameguro', line: '東急東横線', duration: 5, distance: 3.3, fare: 140 },
  { fromStationId: 'nakameguro', toStationId: 'jiyugaoka', line: '東急東横線', duration: 4, distance: 2.8, fare: 140 },
  { fromStationId: 'jiyugaoka', toStationId: 'denenchofu', line: '東急東横線', duration: 3, distance: 2.0, fare: 140 },
  { fromStationId: 'denenchofu', toStationId: 'musashi-kosugi', line: '東急東横線', duration: 8, distance: 6.5, fare: 160 },
  { fromStationId: 'musashi-kosugi', toStationId: 'yokohama', line: '東急東横線', duration: 12, distance: 9.2, fare: 200 },
];

// 双方向接続を生成
const bidirectionalConnections: StationConnection[] = [];
stationConnections.forEach(conn => {
  bidirectionalConnections.push(conn);
  bidirectionalConnections.push({
    fromStationId: conn.toStationId,
    toStationId: conn.fromStationId,
    line: conn.line,
    duration: conn.duration,
    distance: conn.distance,
    fare: conn.fare
  });
});

// ダイクストラ法による最短経路探索
export class RouteSearchEngine {
  private connections: Map<string, StationConnection[]> = new Map();
  private stationMap: Map<string, StationData> = new Map();

  constructor() {
    this.buildNetwork();
  }

  private buildNetwork() {
    // 駅IDから駅データへのマップを構築
    stationDatabase.forEach(station => {
      this.stationMap.set(station.id, station);
    });

    // 接続情報をグラフ構造に変換
    bidirectionalConnections.forEach(conn => {
      if (!this.connections.has(conn.fromStationId)) {
        this.connections.set(conn.fromStationId, []);
      }
      this.connections.get(conn.fromStationId)!.push(conn);
    });
  }

  public searchRoutes(fromStationId: string, toStationId: string): Route[] {
    const routes: Route[] = [];

    // 最短時間ルート
    const shortestTimeRoute = this.findShortestPath(fromStationId, toStationId, 'time');
    if (shortestTimeRoute) {
      routes.push(shortestTimeRoute);
    }

    // 最少乗り換えルート
    const leastTransferRoute = this.findShortestPath(fromStationId, toStationId, 'transfer');
    if (leastTransferRoute && !this.isDuplicateRoute(leastTransferRoute, routes)) {
      routes.push(leastTransferRoute);
    }

    // 最安ルート
    const cheapestRoute = this.findShortestPath(fromStationId, toStationId, 'fare');
    if (cheapestRoute && !this.isDuplicateRoute(cheapestRoute, routes)) {
      routes.push(cheapestRoute);
    }

    return routes.slice(0, 3); // 最大3つのルート候補
  }

  private findShortestPath(fromStationId: string, toStationId: string, criterion: 'time' | 'transfer' | 'fare'): Route | null {
    const distances = new Map<string, number>();
    const previous = new Map<string, { stationId: string; connection: StationConnection } | null>();
    const visited = new Set<string>();
    const queue: string[] = [];

    // 初期化
    this.stationMap.forEach((_, stationId) => {
      distances.set(stationId, Infinity);
      previous.set(stationId, null);
    });
    distances.set(fromStationId, 0);
    queue.push(fromStationId);

    while (queue.length > 0) {
      // 最小距離の未訪問ノードを選択
      let current = queue.reduce((min, stationId) => 
        !visited.has(stationId) && distances.get(stationId)! < distances.get(min)! ? stationId : min
      );

      if (distances.get(current) === Infinity) break;
      if (current === toStationId) break;

      visited.add(current);
      queue.splice(queue.indexOf(current), 1);

      const connections = this.connections.get(current) || [];
      for (const conn of connections) {
        if (visited.has(conn.toStationId)) continue;

        let weight = 0;
        switch (criterion) {
          case 'time':
            weight = conn.duration;
            break;
          case 'fare':
            weight = conn.fare;
            break;
          case 'transfer':
            // 路線変更があれば大きなペナルティ
            const prevConn = previous.get(current);
            weight = prevConn && prevConn.connection.line !== conn.line ? 100 : 1;
            break;
        }

        const alt = distances.get(current)! + weight;
        if (alt < distances.get(conn.toStationId)!) {
          distances.set(conn.toStationId, alt);
          previous.set(conn.toStationId, { stationId: current, connection: conn });
          if (!queue.includes(conn.toStationId)) {
            queue.push(conn.toStationId);
          }
        }
      }
    }

    // 経路復元
    return this.reconstructPath(fromStationId, toStationId, previous);
  }

  private reconstructPath(
    fromStationId: string, 
    toStationId: string, 
    previous: Map<string, { stationId: string; connection: StationConnection } | null>
  ): Route | null {
    const path: { stationId: string; connection: StationConnection }[] = [];
    let current = toStationId;

    while (previous.get(current)) {
      const prev = previous.get(current)!;
      path.unshift({ stationId: current, connection: prev.connection });
      current = prev.stationId;
    }

    if (path.length === 0) return null;

    // RouteSegmentに変換
    const segments: RouteSegment[] = [];
    let currentLine = '';
    let segmentStart = fromStationId;
    let segmentDuration = 0;
    let segmentFare = 0;

    for (let i = 0; i < path.length; i++) {
      const step = path[i];
      const connection = step.connection;

      if (connection.line !== currentLine) {
        // 新しいセグメント開始
        if (currentLine && segmentStart !== connection.fromStationId) {
          // 前のセグメントを完了
          const fromStation = this.stationMap.get(segmentStart)!;
          const toStation = this.stationMap.get(connection.fromStationId)!;
          segments.push(this.createRouteSegment(fromStation, toStation, currentLine, segmentDuration, segmentFare));
        }
        
        currentLine = connection.line;
        segmentStart = connection.fromStationId;
        segmentDuration = 0;
        segmentFare = 0;
      }

      segmentDuration += connection.duration;
      if (connection.fare > 0) segmentFare = Math.max(segmentFare, connection.fare);
    }

    // 最後のセグメント
    if (currentLine) {
      const fromStation = this.stationMap.get(segmentStart)!;
      const toStation = this.stationMap.get(toStationId)!;
      segments.push(this.createRouteSegment(fromStation, toStation, currentLine, segmentDuration, segmentFare));
    }

    const totalDuration = segments.reduce((sum, seg) => sum + seg.duration, 0);
    const totalCost = segments.reduce((sum, seg) => sum + (seg.line.name.includes('徒歩') ? 0 : 170), 0);
    const transferCount = Math.max(0, segments.filter(seg => !seg.line.name.includes('徒歩')).length - 1);

    return {
      id: `route_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      segments,
      totalDuration,
      totalCost,
      transferCount,
      createdAt: new Date().toISOString()
    };
  }

  private createRouteSegment(
    fromStation: StationData, 
    toStation: StationData, 
    lineName: string, 
    duration: number, 
    fare: number
  ): RouteSegment {
    const now = new Date();
    const departureTime = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
    now.setMinutes(now.getMinutes() + duration);
    const arrivalTime = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });

    return {
      id: `seg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from: {
        ...fromStation,
        line: lineName,
        exitPositions: fromStation.exitPositions || []
      },
      to: {
        ...toStation,
        line: lineName,
        exitPositions: toStation.exitPositions || []
      },
      line: {
        id: lineName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase(),
        name: lineName,
        color: this.getLineColor(lineName),
        stations: [],
        carCount: this.getCarCount(lineName)
      },
      departureTime,
      arrivalTime,
      duration,
      trainType: this.getTrainType(lineName),
      carCount: this.getCarCount(lineName),
      recommendedCar: this.getRecommendedCar(lineName),
      exitInfo: {
        recommendedExit: '改札口',
        walkingTime: 2,
        recommendedCar: this.getRecommendedCar(lineName),
        exitNumber: '1'
      }
    };
  }

  private isDuplicateRoute(newRoute: Route, existingRoutes: Route[]): boolean {
    return existingRoutes.some(route => {
      if (route.segments.length !== newRoute.segments.length) return false;
      return route.segments.every((seg, i) => 
        seg.from.id === newRoute.segments[i].from.id &&
        seg.to.id === newRoute.segments[i].to.id &&
        seg.line.name === newRoute.segments[i].line.name
      );
    });
  }

  private getLineColor(lineName: string): string {
    const colorMap: { [key: string]: string } = {
      'JR山手線': '#9ACD32',
      'JR中央線': '#F15A22',
      'JR東海道線': '#F68B1E',
      'JR京浜東北線': '#00B2E5',
      '東京メトロ丸ノ内線': '#F62E36',
      '東京メトロ銀座線': '#F39700',
      '東京メトロ日比谷線': '#B5B5AC',
      '東京メトロ千代田線': '#00BB85',
      '東京メトロ東西線': '#009639',
      '東急東横線': '#DA0442',
      '京王線': '#DD0077',
      '小田急線': '#2E7D32',
      '徒歩': '#999999'
    };
    
    for (const [key, color] of Object.entries(colorMap)) {
      if (lineName.includes(key)) {
        return color;
      }
    }
    return '#666666';
  }

  private getCarCount(lineName: string): number {
    if (lineName.includes('山手線') || lineName.includes('京浜東北線')) return 11;
    if (lineName.includes('中央線') || lineName.includes('東海道線')) return 10;
    if (lineName.includes('メトロ')) return 8;
    if (lineName.includes('東急') || lineName.includes('京王') || lineName.includes('小田急')) return 10;
    if (lineName.includes('徒歩')) return 0;
    return 8;
  }

  private getTrainType(lineName: string): string {
    if (lineName.includes('中央線')) return '快速';
    if (lineName.includes('東海道線')) return '快速';
    if (lineName.includes('京浜東北線')) return '快速';
    if (lineName.includes('徒歩')) return '徒歩';
    return '普通';
  }

  private getRecommendedCar(lineName: string): number {
    const carCount = this.getCarCount(lineName);
    if (carCount === 0) return 0;
    return Math.ceil(carCount / 2);
  }
}

export const routeEngine = new RouteSearchEngine();