import { FLAVOR_CONFIG } from './env.js';

export const API_CONFIG = {
  CODE_API_TIMEOUT_MS: 10_000,
  HOYO_API_TIMEOUT_MS: 10_000,
  REDEEM_INTERVAL_MINUTES: FLAVOR_CONFIG?.config?.REDEEM_INTERVAL_MINUTES ?? 180,
  RETRY_INTERVAL_MINUTES: 2, // 2分後短期リトライ
  CATCH_UP_DELAY_MS: FLAVOR_CONFIG?.config?.CATCH_UP_DELAY_MS ?? 15_000,
  CATCH_UP_JITTER_MAX_MS: 30_000, // キャッチアップ待機ランダム揺らぎ
  CATCH_UP_KEEPALIVE_INTERVAL_MS: 20_000, // キャッチアップ待機中のSW停止防止分割間隔
  DAILY_SIGN_JITTER_MAX_MINUTES: 30, // ログボ定時アラーム分散幅
  INTER_REQUEST_DELAY_MS: 5_200, // 5.2秒ウェイト
  INTER_REQUEST_JITTER_MAX_MS: 1_500, // コード交換間ランダム揺らぎ
  SIGN_GAME_DELAY_MS: 1_500, // ログボゲーム間ウェイト
  SIGN_GAME_JITTER_MAX_MS: 1_000, // ログボゲーム間ランダム揺らぎ
  MAX_CODE_RETRIES: 3,
  RETRY_DELAY_STEPS_MINUTES: [2, 10, 30], // 短期リトライ段階間隔
  RETRY_JITTER_MAX_MINUTES: 0.5, // リトライ遅延ランダム揺らぎ
  BACKOFF_DURATION_MS: 30 * 60 * 1000, // 30分間バックオフ
  BACKOFF_STEPS_MS: [30 * 60 * 1000, 60 * 60 * 1000, 120 * 60 * 1000], // 指数バックオフ段階
  AUTO_ATTEMPT_COOLDOWN_MINUTES: 180, // 自動キャッチアップ再試行クールダウン
  NOT_LOGGED_IN_COOLDOWN_MS: 24 * 60 * 60 * 1000, // REDEEM 未ログイン時の自動再確認クールダウン
  NOT_LOGGED_IN_COOLDOWN_GRACE_MS: 5 * 60 * 1000, // 24hクールダウン判定の猶予マージン
  LOGIN_NOTIFICATION_COOLDOWN_MS: 7 * 24 * 60 * 60 * 1000, // 未ログイン継続時の再通知間隔
  ALARM_DEDUPE_WINDOW_MS: 30 * 60 * 1000, // 定時アラームの短時間重複防止ウィンドウ
  MANUAL_COOLDOWN_MS: 60_000, // 手動実行ボタン連打制限
  MAX_EXTERNAL_PAYLOAD_BYTES: 256 * 1024, // 256KB制限
  MAX_NEW_CODES_PER_FETCH: 50, // 1回あたりの最大取得コード数
  DAILY_NEW_CODE_LIMIT: 20, // 1日あたりの新規コード上限
  STORAGE_WARNING_THRESHOLD: 0.8, // 80%容量監視
  MAX_REDEEMED_HISTORY_LIMIT: 3000, // 古い確定記録整理の閾値
  MAX_EXECUTION_LOGS: 50, // ポップアップ・ストレージ保持ログ件数
  IS_DEV: FLAVOR_CONFIG?.config?.IS_DEV ?? false,
  FLAVOR_UI: FLAVOR_CONFIG?.ui ?? {
    badgeText: ''
  }
};

export const ALARM_NAMES = {
  AUTO_REDEEM: 'hoyo_auto_redeem_alarm',
  RETRY: 'hoyo_retry_alarm',
  DAILY_SIGN: 'hoyo_daily_sign_alarm',
  SIGN_RETRY: 'hoyo_sign_retry_alarm'
};

export const MESSAGE_TYPES = Object.freeze({
  TRIGGER_MANUAL_REDEEM: 'TRIGGER_MANUAL_REDEEM',
  TRIGGER_MANUAL_SIGN: 'TRIGGER_MANUAL_SIGN',
  TRIGGER_INITIAL_CATCH_UP: 'TRIGGER_INITIAL_CATCH_UP',
});

export const STATUS_MAP = {
  SUCCESS: 0,
  ALREADY_CLAIMED: 1,
  EXPIRED: 2,
  INVALID: 3,
  FAILED: 4,
  PENDING_RETRY: 5
};

export const ALLOWED_REGIONS = [
  'os_usa', 'os_euro', 'os_asia', 'os_cht',
  'prod_official_usa', 'prod_official_eur', 'prod_official_asia', 'prod_official_cht', 'prod_official_jp',
  'prod_gf_us', 'prod_gf_eu', 'prod_gf_jp', 'prod_gf_sg'
];
