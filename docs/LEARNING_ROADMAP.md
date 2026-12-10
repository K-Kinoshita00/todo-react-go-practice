# 学習ロードマップ

このファイルだけ読めば、翌日同じ方針で再開できます。コードは手書きし、AI にはレビューだけ依頼します。

## 現在地

再開したらここを見て、当日セクションだけ開く。

- 今日やる日: Day 43
- 最後に完了した日: Day 42

## 毎日の手順

1. `/start-day` する（「現在地」の当日セクションだけ開く。完成実装は出さない）
2. 手元に `docs/private/` がある場合だけ、当日の対応表を見る
3. 手書きで実装する（AI にコードを書かせない）
4. わからない場合はAIに質問をしていい、AIはどう編集すればいいかを教えるが直接書き換えは行わない
5. `/review-day` する（当日の完了条件と整合性だけ見る。実装は返さない）
6. `/review-day` が Pass なら `/next-day`。振り返りの答えはこのチャットで書く（ロードマップには書かない）

1 日は約 1 時間。終わらなければ同じ Day を翌日も続ける。先の Day は読まない。

## 設計方針

後から層を足さない。空でもディレクトリと責務は最初から置く。

`latest` / `@latest` は書かない。入れる時点でその時の最新に近い具体版を調べ、その番号をコマンド・Compose・`package.json` / `go.mod` に書く。ツールを「または同等」で選んだら、選んだ版を下の表に追記する。

### このリポジトリの版（2026-09 時点）

下は当時入れた版の記録。これから足すものはこの表をコピーせず、その日の最新に近い版をピンする。

- Node `26.0.0` / pnpm `12.4.1`
- Go `1.27.1`
- PostgreSQL `17.5`
- React `19.2.8` / React DOM `19.2.8`
- Vite `8.2.2`（作成: `pnpm create vite@8.2.2 web --template react-ts`）
- TypeScript `6.0.2`
- MUI `9.3.1` / Emotion `11.14.x`
- `lib/pq` `1.12.3`
- oapi-codegen `v2.8.0`
- Redocly CLI `2.49.0`
- openapi-typescript `7.13.0`
- uuid（Go）`1.6.0`
- TanStack Query `5.102.8`
- Vitest `5.0.0`
- Testing Library `16.3.3`
- golang-jwt/jwt `5.3.1`
- amazon-cognito-identity-js `6.3.20`
- react-router `8.4.0`
- playwright `1.63.0`
- oxfmt `0.70.0`
- oxlint `1.79.0`

### モノレポ

- `api/` — Go。`pkg/domain` / `application` / `infra` / `interface` / `registry`
- `web/` — Vite + React + MUI。`src/features` / `providers` / `lib`
- `openapi/` — 契約の単一ソース
- `database/migrations/` — SQL マイグレーション
- ルート `compose.yaml` と `Makefile` — ローカル一式

### 各層がしないこと

- `domain` — HTTP、SQL、AWS SDK を知らない
- `application` — Echo / React / 具体的な DB ドライバを知らない
- `infra` — ユースケース判断を持たない。I/O の実装だけ
- `interface` — ビジネスルールを持たない。HTTP の入出力とミドルウェアだけ
- `registry` — 生成と配線だけ。ロジックを書かない
- `web/src/features` — 他 feature の内部を直接 import しない
- `web/src/lib` — 画面固有の文言やレイアウトを持たない

### 認証（差し替え可能な AuthService）

同じ interface のまま実装だけ替える。

1. HS256 の自前 JWT（Bearer / claims / middleware を理解する）
2. LocalStack の Cognito User Pool + JWKS 検証
3. 実 AWS Cognito（同じ interface）

LocalStack コミュニティ版で Cognito が不足する場合は、無料枠の実 Cognito をローカルから使う。Day 26 で判断する。

### AWS（最後に載せる）

ローカルで完成してからクラウドへ行く。Day 36 の請求アラームを飛ばさない。

無料枠に寄せる最終形:

- Web: S3 + CloudFront
- 認証: Cognito（MAU 無料枠）
- API + DB: EC2 `t3.micro` / `t4g.micro` 1 台に Docker（API + Postgres）

ECS + ALB + RDS は理解用の短時間ラボにし、使い終わったら破棄する。常時起動しない。

## 全体の完了条件

- ログインしたユーザーが自分の ToDo を CRUD できる
- ローカルは Compose 一発で起動する
- PR で lint / test が回る
- 無料枠寄りの AWS に載せられる
- 公開面に、非公開の参考実装の名前・URL・アカウント情報がない

---

## Day 1 — ディレクトリ骨格

目標: 空でも責務が分かるモノレポの骨格を置く。

やること:

- 次のディレクトリを作る。中身は `.gitkeep` か、層の役割を 1 行書いた README でよい
  - `api/cmd/server/`
  - `api/pkg/domain/entity/`
  - `api/pkg/domain/domainservice/`
  - `api/pkg/application/usecase/`
  - `api/pkg/application/queryservice/`
  - `api/pkg/application/authservice/`
  - `api/pkg/infra/repository/`
  - `api/pkg/infra/auth/`
  - `api/pkg/interface/handler/`
  - `api/pkg/interface/middleware/`
  - `api/pkg/interface/gen/openapi/`
  - `api/pkg/registry/`
  - `web/src/features/todos/`
  - `web/src/providers/auth/`
  - `web/src/lib/axios/`
  - `web/src/lib/cognito/`
  - `web/src/lib/react-query/`
  - `openapi/`
  - `database/migrations/`
- 公開ファイルに、社内参考実装の名前や URL を書かない

完了条件:

- 上記ディレクトリが存在する
- 各層が「何をしないか」を自分の言葉で説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

domain / application / infra のうち 1 つを選び、「してはいけないこと」を一文で書いてください。

翌日の入口: `compose.yaml`（未作成）

---

## Day 2 — PostgreSQL だけ起動する

目標: Compose で DB だけを安定起動する。

やること:

- ルートに `compose.yaml` を置く
- PostgreSQL 17.5 のサービスを 1 つ定義する（`postgres:17.5`。`latest` は使わない）
- ポート、ユーザー、パスワード、DB 名は環境変数にする
- `.env` は git に入れない。`.env.example` にキーだけ書く
- `docker compose up -d` で起動し、`psql` または GUI で接続できることを確認する

完了条件:

- `localhost:5432` に接続できる
- コンテナ再起動後もボリュームでデータが残る

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

パスワードを環境変数にした理由と、ボリュームが再起動後に何を残すかを書いてください。

翌日の入口: `api/cmd/server/` と `compose.yaml`

---

## Day 3 — API の health

目標: API コンテナが `GET /health` を返す。

やること:

- `api/` に Go モジュールを初期化する（Go 1.25.6）
- `cmd/server` で HTTP サーバを立て、`GET /health` が `{"status":"ok"}` を返す
- API 用 Dockerfile を用意し、Compose から起動する
- ホットリロードは必須にしない。動けばよい
- domain / usecase にはまだロジックを書かない

完了条件:

- `curl http://localhost:8080/health` が 200 を返す
- API と DB が同じ Compose ネットワークにいる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

health の JSON を domain に書かなかった理由を書いてください。

翌日の入口: Day 4 で Vite 雛形を入れる

---

## Day 4 — Vite + MUI の空画面

目標: Web コンテナで MUI の空画面が出る。

やること:

- 次で Vite + React + TypeScript の雛形を入れる（`latest` は使わない）
  - `pnpm create vite@8.2.2 web --template react-ts`
- Day 1 で `web/` が空でないと create は失敗する。一時ディレクトリに同じコマンドで作り、`package.json` / Vite 設定 / `src` の雛形だけ `web/` に移す
- Day 1 の `features` / `providers` / `lib` は消さない
- MUI 9.3.1 を入れ、画面に見出し 1 つを出す
- Compose に web サービスを追加する（開発サーバ。Node 26.0.0）
- API はまだ呼ばない

完了条件:

- ブラウザで `http://localhost:3000`（または決めたポート）が開く
- MUI のコンポーネントが 1 つ以上描画されている

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

Day 1 の `features` などを消さずに、Vite のどのファイルを `web/` に移しましたか。

翌日の入口: `Makefile`（未作成）

---

## Day 5 — Makefile と環境変数

目標: 日常操作を Makefile に寄せる。

やること:

- `make up` / `down` / `logs` / `ps` を定義する
- lint 用の空ターゲットを予約する（中身は後で足す）
- `.env.example` を完成させる（DB、API ポート、Web ポート）
- README に「ローカル起動は `make up`」と 1 行足してよい。手順の本体はこのファイルに残す

完了条件:

- `make up` で web / api / db が起動する
- シークレットが git に含まれない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

シークレットが git に入っていないことを、どのコマンドで確認しましたか。

翌日の入口: `openapi/openapi.yaml`

---

## Day 6 — OpenAPI に health

目標: 契約をコードより先に置く。

やること:

- `openapi/openapi.yaml` を OpenAPI 3 で作る
- `GET /health` だけ定義する
- 実装は当日は触らない。すでに動いている health とパスを揃える

完了条件:

- 仕様ファイル単体で health のリクエストとレスポンスが読める
- 実装のパスと仕様のパスが一致する

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

health のパスを先に OpenAPI に書いた理由を書いてください。

翌日の入口: `openapi/openapi.yaml`

---

## Day 7 — OpenAPI に todos CRUD

目標: ToDo の契約を仕様だけで固める。

やること:

- `Todo` スキーマ（id, title, completed, createdAt など最小）
- `GET /todos` / `POST /todos` / `GET /todos/{id}` / `PATCH /todos/{id}` / `DELETE /todos/{id}`
- エラーレスポンスの形を 1 つ決める
- 認証ヘッダはまだ必須にしない（Day 24 で足す）
- 実装は書かない

完了条件:

- CRUD 5 操作が仕様にある
- 後から実装する人が仕様だけ見てハンドラを書ける

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

仕様だけ見て、`POST /todos` が何を受けて何を返すか説明してください。

翌日の入口: `api/pkg/interface/gen/openapi/`

---

## Day 8 — API コード生成

目標: 仕様からサーバの型とインタフェースを生成する。

やること:

- oapi-codegen v2.8.0（または同等。選んだら「固定バージョン」表に版を追記）の設定を `api/` に置く
- 生成物は `api/pkg/interface/gen/openapi/` に出す
- 生成コマンドを Makefile に足す（例: `make generate-api`）
- 生成物は手で編集しない

完了条件:

- 生成された ServerInterface に todos のメソッドがある
- 生成をやり直しても差分が安定する

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

生成ファイルを手で直してはいけない理由を書いてください。

翌日の入口: `web/` の生成設定

---

## Day 9 — Web コード生成

目標: 同じ仕様からクライアント型を生成する。

やること:

- orval / openapi-typescript 7.13.0 など、1 つ選んで固定する。選んだら「固定バージョン」表に版を追記する。`latest` は使わない
- 生成物の置き場を `web/src/` 配下に決める
- `make generate-web` を足す
- 画面からはまだ呼ばない

完了条件:

- todos の型またはクライアント関数が生成されている
- API 側とパス・型名がずれていない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

API と Web で同じになった型名を 1 つ挙げてください。

翌日の入口: `compose.yaml` の swagger サービス

---

## Day 10 — Swagger UI

目標: ブラウザで契約を確認できる。

やること:

- Compose に Swagger UI を追加する
- バンドル済み、または単一の `openapi.yaml` をマウントする
- `make up` で UI が開くようにする

完了条件:

- ブラウザで health と todos の定義が見える
- 「仕様が単一ソース」になっている

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

「仕様が単一ソース」とは、今日の構成ではどのファイルが本体ですか。

翌日の入口: `database/migrations/`

---

## Day 11 — マイグレーション

目標: `todos` テーブルをマイグレーションで作る。

やること:

- ツールは Flyway か golang-migrate のどちらかに固定する
- `database/migrations/` に CREATE TABLE を書く
- id, title, completed, created_at, updated_at
- Compose から migrate を実行できるようにする（Makefile 推奨）
- アプリの CRUD はまだ書かない

完了条件:

- 空の DB に対して migrate が通る
- 同じ migrate を再実行しても壊れない（バージョン管理されている）

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

同じ migrate を二度流しても壊れない理由を書いてください。

翌日の入口: `api/pkg/infra/repository/`

---

## Day 12 — repository

目標: SQL を infra に閉じる。

やること:

- `todos` の insert / list / get / update / delete を repository に書く
- インタフェースは application 側に置くか、domain のポートにする
- handler から SQL を直接呼ばない
- まだ HTTP に繋がない。確認は一時コードでよい

完了条件:

- repository が insert / list を持つ（確認は一時コードでよい）
- SQL が handler / usecase に漏れていない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

SQL を handler に書かなかった理由を書いてください。

翌日の入口: `api/pkg/infra/repository/` のテスト

---

## Day 13 — repository テスト

目標: SQL の insert / list を `go test` で固定する。

やること:

- Compose の Postgres に対する repository テストを書く
- insert した 1 件が get と list で取れることを断言する
- handler / usecase は触らない

完了条件:

- `go test` が repository を通す
- 失敗メッセージで何が壊れたか分かる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

Insert が返した id を、なぜ List と FindByID の両方で確認しましたか。

翌日の入口: `api/pkg/domain/entity/` と `api/pkg/application/usecase/`

---

## Day 14 — domain と usecase

目標: ユースケースが「何をするか」を持つ。

やること:

- `Todo` エンティティを domain に置く
- 作成・更新・削除・一覧の usecase を書く
- usecase は repository インタフェースに依存する
- バリデーションは最低限（title 空禁止など）
- HTTP にはまだ繋がない

完了条件:

- 手元実行で、作成した ToDo が一覧に出る
- usecase が `net/http` や Echo を import していない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

usecase が `net/http` を import してはいけない理由を書いてください。

翌日の入口: `api/pkg/interface/handler/` と `api/pkg/registry/`

---

## Day 15 — handler と registry

目標: 生成インタフェースを実装し、DI で配線する。

やること:

- handler が OpenAPI 生成の ServerInterface を満たす
- registry で db / repository / usecase / handler を組み立てる
- `cmd/server` は registry を呼ぶだけにする
- 認証は入れない

完了条件:

- サーバが生成インタフェース経由で todos を受け付ける
- 新規依存の追加場所が registry だと説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

新しい DB 依存を足すとき、`new` はどこに書きますか。

翌日の入口: `api/pkg/interface/handler/` のテスト

---

## Day 16 — handler テスト

目標: HTTP の入出力を `httptest` で固定する。

やること:

- usecase をモックまたはフェイクにする
- 200 / 400 / 404 を断言する（空タイトルは 400、無い id は 404）
- ビジネスルールは usecase 側のまま。handler に SQL を書かない

完了条件:

- `go test` が handler を通す
- handler が SQL を直接呼んでいない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

空タイトルを 400 にする判断は、handler と usecase のどちらが持ちますか。

翌日の入口: 起動中の API と Swagger UI

---

## Day 17 — curl で CRUD

目標: 未認証で ToDo の CRUD が通る。

やること:

- Swagger または curl で 5 操作を試す
- 存在しない id は 404
- 壊れた JSON は 400
- 動作確認で見つけたバグだけ直す。先の機能は足さない

完了条件:

- 作成・取得・更新・削除・一覧がすべて期待どおり
- DB を直接見ても行と一致する

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

curl で作った行と DB の行が一致することを、どう確認しましたか。

翌日の入口: `web/src/features/todos/`

---

## Day 18 — 一覧 UI

目標: MUI で ToDo 一覧が出る。

やること:

- 一覧画面を 1 枚作る
- API の list を呼ぶ（fetch 直書きでよい。Query は Day 21）
- ローディング中の表示を 1 つ入れる
- 作成フォームはまだ作らない

完了条件:

- ブラウザを開くと、Day 17 で作ったデータが見える
- API 停止時に画面が白くならない（エラー表示でよい）

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

API を止めたとき、画面に何を出しましたか。

翌日の入口: 同じ一覧画面

---

## Day 19 — 作成 UI

目標: 画面から ToDo を追加できる。

やること:

- タイトル入力と送信ボタン
- 成功後に一覧を更新する
- 空タイトルは送れない

完了条件:

- 画面から追加した行が一覧に出る
- リロードしても残る

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

空タイトルを送れなくしたのは、画面・API のどちら（または両方）ですか。

翌日の入口: 同じ一覧画面

---

## Day 20 — 更新と削除

目標: 完了トグルと削除ができる。

やること:

- チェックで `completed` を PATCH する
- 削除ボタンで DELETE する
- 確認ダイアログは任意。誤削除防止は推奨

完了条件:

- 完了状態がリロード後も保たれる
- 削除した行が一覧と DB から消える

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

削除した行が一覧と DB の両方から消えたことを、どう確認しましたか。

翌日の入口: `web/src/lib/react-query/` と `web/src/features/todos/`

---

## Day 21 — Query と features 整理

目標: データ取得を hooks に寄せ、feature 境界を整える。

やること:

- TanStack Query を入れる
- list / create / update / delete を hooks にする
- コンポーネントから URL 文字列を消す
- `features/todos` 以外に ToDo 専用ロジックを置かない

完了条件:

- 画面コンポーネントが API パスを知らない
- 作成・更新後に一覧が自動で更新される

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

一覧コンポーネントから消した URL 文字列はどれですか。

翌日の入口: 同じ画面の空・エラー

---

## Day 22 — 空とエラー

目標: 正常系以外でも使える。

やること:

- 0 件のときの表示
- API エラーの表示
- 通信中の二重送信防止（ボタン disable など）

完了条件:

- DB を空にすると空状態が見える
- API を止めるとエラー状態が見える
- 連打しても重複作成されない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

空状態と API エラー状態の違いを、画面の文言で説明してください。

翌日の入口: `web/src/features/todos/` のテスト

---

## Day 23 — Web 単体テスト

目標: 一覧・空・エラーを HTTP なしで固定する。

やること:

- Vitest と Testing Library を入れる（入れる日の最新に近い版をピンし、表に追記。`latest` は使わない）
- API はモックする。実サーバは起動しない
- 一覧表示、0 件の空状態、エラー状態を断言する
- ToDo 専用のテストは `features/todos` に閉じる

完了条件:

- Web のテストコマンドが通る
- コンポーネントが実 API に依存しない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

テストが実サーバを起動しない理由を書いてください。

翌日の入口: `api/pkg/application/authservice/` と `api/pkg/infra/auth/`

---

## Day 24 — HS256 JWT

目標: Bearer と claims を自前 JWT で理解する。

やること:

- 開発用に JWT を発行する小さな手段を用意する（スクリプトまたは一時エンドポイント）
- API middleware で `Authorization: Bearer` を検証する
- `/health` は検証しない。todos は検証する
- claims に `sub` を入れる
- OpenAPI に Bearer を足してよい

完了条件:

- トークンなしの todos は 401
- 正しいトークンで Day 17 と同じ CRUD ができる
- usecase が JWT ライブラリを直接 import していない（infra / middleware 側）

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

JWT の検証を usecase に置いてはいけない理由を書いてください。

翌日の入口: `web/src/lib/axios/` と `web/src/providers/auth/`

---

## Day 25 — Web が Bearer を付ける

目標: 画面のリクエストにトークンが乗る。

やること:

- axios（または fetch ラッパ）の interceptor で Authorization を付ける
- 開発中は発行した JWT を手元でセットしてよい（ログイン画面は Day 28）
- 401 のときの表示を 1 つ決める

完了条件:

- ブラウザのネットワークタブで Bearer が見える
- トークンを外すと一覧が 401 になる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

トークンを外したとき、一覧はどうなりますか。

翌日の入口: `compose.yaml` の LocalStack

---

## Day 26 — LocalStack と User Pool

目標: ローカルで Cognito 相当の User Pool を立てる。

やること:

- Compose に LocalStack を追加する
- 初期化スクリプトで User Pool と App Client を作る
- テストユーザーを 1 人作る
- 発行した IdToken / AccessToken を控える
- コミュニティ版で User Pool が作れない場合は、無料枠の実 Cognito をローカルから使う（フォールバック）。選んだ理由を自分用メモに残す（公開ファイルにアカウント ID を書かない）

完了条件:

- トークンを 1 つ取得できる
- jwt の issuer / audience が説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

今日取ったトークンの issuer と audience は何ですか。

翌日の入口: `api/pkg/infra/auth/`

---

## Day 27 — JWKS 検証へ差し替え

目標: AuthService の実装を JWKS 検証に替える。

やること:

- JWKS から署名を検証する
- iss / aud / exp を見る
- HS256 実装は残してもよいが、起動設定で切り替える
- handler / usecase は触らない（触るなら registry と infra だけ）

完了条件:

- Day 26 のトークンで todos が通る
- 改ざんトークンは 401
- 「検証実装だけ替えた」と説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

HS256 から JWKS に替えたとき、触った層はどこですか。

翌日の入口: `web/src/lib/cognito/` と `web/src/providers/auth/`

---

## Day 28 — ログイン画面

目標: 画面からサインインし、トークンを保持する。

やること:

- メール（またはユーザー名）とパスワードのフォーム
- Cognito クライアント（amazon-cognito-identity-js など）でサインインする
- トークンをメモリまたはセッションストレージに持つ。永続方針を 1 つ決める
- 未ログインならログインへ寄せる

完了条件:

- ログイン後に一覧が見える
- ログアウトすると一覧 API が 401 になる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

ログアウトしたあと、一覧 API が 401 になる理由を書いてください。

翌日の入口: `todos` テーブルと usecase

---

## Day 29 — 自分の ToDo だけ

目標: `sub` で所有者を分ける。

やること:

- `todos` に owner（`sub`）列を足すマイグレーション
- 作成時に `sub` を保存する
- list / get / update / delete は自分の行だけ
- 他人の id を指定したら 404（存在を漏らさない）

完了条件:

- ユーザー A の ToDo がユーザー B に見えない
- 既存の自分の操作はこれまでどおり動く

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

他人の ToDo を 404 にする理由を書いてください（403 ではない理由）。

翌日の入口: `api/pkg/interface/middleware/`

---

## Day 30 — バリデーション、CORS、ヘッダ

目標: 公開前の最低限の防御を入れる。

やること:

- OpenAPI のバリデーションをサーバで効かせる（または同等の入力検証）
- CORS を Web の origin だけに絞る
- セキュリティヘッダ（少なくとも `X-Content-Type-Options` とフレーム抑制）
- エラー本文に内部情報（SQL、スタック）を出さない

完了条件:

- 不正な body が 400 になる
- 許可していない origin からブラウザは呼べない
- エラー JSON に内部実装が混ざらない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

エラー JSON に出してはいけない情報を 1 つ挙げてください。

翌日の入口: `api/pkg/application/usecase/` のテスト

---

## Day 31 — usecase テスト

目標: ビジネスルールを HTTP なしで固定する。

やること:

- repository をモックまたはフェイクにする
- 作成（空タイトル拒否）と「他人の ToDo は更新できない」をテストする
- テストは `api/` で `go test` できるようにする

完了条件:

- `go test` が usecase を通す
- 失敗メッセージで何が壊れたか分かる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

usecase テストが落ちたとき、メッセージから何が分かれば十分ですか。

翌日の入口: `api/pkg/interface/middleware/` のテスト

---

## Day 32 — auth middleware テスト

目標: 未認証と他人の資源を HTTP で固定する。

やること:

- トークンなしの todos は 401
- 他人の id は 404（存在を漏らさない）
- `/health` は認証なしで 200 のまま

完了条件:

- `go test` が middleware（または handler + middleware）を通す
- usecase が JWT ライブラリを直接 import していない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

`/health` を認証なしのままにした理由を書いてください。

翌日の入口: Web と API の E2E

---

## Day 33 — E2E

目標: ログインして CRUD までをブラウザで固定する。

やること:

- Playwright（または同等）を 1 つ選んで固定する。選んだら「固定バージョン」表に版を追記する。`latest` は使わない
- Compose 上の web / api / db を使う
- ログイン → 作成 → 一覧 → 更新 → 削除を 1 本のテストにする

完了条件:

- E2E が 1 本通る
- 失敗時にどの操作で落ちたか分かる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

E2E が落ちたとき、どの操作まで成功したか分かるようにした方法は何ですか。

翌日の入口: `Makefile` の format / lint / 型チェック

---

## Day 34 — format / lint / 型チェック

目標: CI に載せるコマンドをローカルで固定する。

やること:

- API: `gofmt` と `go vet`（golangci-lint は任意）
- Web: format、lint、`tsc --noEmit`
- Makefile の `format` / `lint` / `test` を実装する（`go test` と Web 単体）
- `make test-e2e` を足す
- 生成物は lint 対象から外す

完了条件:

- `make format && make lint && make test` が通る
- `make test-e2e` が通る
- 意図的に壊すとどれかが失敗する

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

format / lint / test のうち、意図的に壊すと先に落ちるのはどれですか。

翌日の入口: `.github/workflows/`

---

## Day 35 — GitHub Actions

目標: PR で品質チェックが回る。

やること:

- pull_request で lint / test / e2e を回す
- Node と Go は、入れる日の最新に近い版を workflow に書く（表に追記。`latest` は使わない）
- シークレットを workflow に直書きしない
- デプロイはまだしない

完了条件:

- 空の PR または同じブランチで workflow が成功する
- フォーマットを崩すと CI が落ちる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

workflow にシークレットを直書きしてはいけない理由を書いてください。

翌日の入口: AWS アカウントの請求設定（コンソール）

---

## Day 36 — 請求アラームと最小 IAM

目標: 課金を先に止める仕組みを作る。

やること:

- 請求アラーム（少額、例: 1 USD と 5 USD）を入れる
- ルートユーザーで日常作業しない。作業用 IAM ユーザーまたは Identity Center
- 使うサービスだけに権限を絞る方針をメモする（公開ファイルにアカウント ID を書かない）
- この Day が終わるまで他の AWS リソースを作らない

完了条件:

- アラームが「OK」で存在する
- 作業用の人（またはロール）でコンソールに入れる
- ルートのアクセスキーを作っていない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

ルートユーザーで日常作業しない理由を書いてください。

翌日の入口: Cognito コンソール

---

## Day 37 — 実 Cognito

目標: ローカルアプリを実 User Pool に向ける。

やること:

- User Pool と公開クライアントを 1 つ作る
- ローカル Web / API の環境変数だけを差し替える
- テストユーザーでログインする
- プール ID を README に書かない。`.env` のみ

完了条件:

- 実 Cognito のトークンでローカル todos が通る
- LocalStack 用設定と実 Cognito 用設定が切り替えできる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

プール ID を README に書かない理由を書いてください。

翌日の入口: `web/` の本番ビルド

---

## Day 38 — S3 と CloudFront

目標: 静的 Web を安く公開する。

やること:

- `web` を本番ビルドする
- S3 に置き、CloudFront で配信する
- バケットは公開設定にせず、CloudFront 経由だけにする
- API の origin をビルド時環境変数で渡す

完了条件:

- CloudFront の URL でログイン画面が出る
- S3 を直接匿名 GET できない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

S3 を直接匿名 GET できないようにした設定は何ですか。

翌日の入口: EC2（または同等の 1 台）

---

## Day 39 — API を安価ホスト

目標: API と Postgres を 1 台に載せる。

やること:

- `t3.micro` または `t4g.micro` を 1 台（無料枠対象を確認する）
- Docker で api + db を動かす
- セキュリティグループは自分の IP と CloudFront / Web から必要なポートだけ
- HTTPS は、手元のドメインがある場合のみ。なければ HTTP + 制限 IP で学習し、公開範囲を狭くする
- ECS + ALB + RDS は、この Day の本線にしない。やるなら別ラボとして作り、当日中に破棄する

完了条件:

- 公開 Web から API の health が通る
- インスタンスの hourly 料金が何か言える

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

今日立てたインスタンスの hourly 料金はいくらですか。

翌日の入口: `.github/workflows/`

---

## Day 40 — GitHub OIDC デプロイ

目標: 長期アクセスキーなしでデプロイする。

やること:

- GitHub Actions から AWS へ OIDC で入る
- Web の S3 同期（と CloudFront 無効化）を workflow にする
- API 側はイメージ転送または `scp` / SSM など、キーをリポジトリに置かない方法を 1 つ選ぶ
- 環境ごとのシークレットは GitHub Secrets または OIDC ロールに閉じる

完了条件:

- 手元に AWS アクセスキーを置かずに main（または決めた枝）へ push して Web が更新される
- workflow ログにシークレットが出ない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

OIDC にしたことで、手元に置かなくなったものは何ですか。

翌日の入口: 請求コンソールと作ったリソース一覧

---

## Day 41 — 費用確認と破棄手順

目標: 残すものと消すものを固定する。

やること:

- コストエクスプローラーまたは請求を見る
- 残すもの: Cognito / S3 / CloudFront / 必要な EC2 1 台
- 消すもの: 実験用の ALB、NAT、RDS、余った EBS、未使用 Elastic IP
- 破棄手順を `docs/LEARNING_ROADMAP.md` のこの節に、サービス名だけで追記する（ID は書かない）
- 止め方（EC2 stop）と消し方（destroy）を区別する

完了条件:

- 不要リソースが残っていない
- 翌月も残す場合の概算が言える
- 「現在地」を Day 41 完了にする

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

EC2 の stop と destroy の違いは何ですか。

翌日の入口: Day 42（OAuth2 / OIDC の地図）

---

## Day 42 — OAuth2 / OIDC の地図

目標: Authorization Code、IdToken / AccessToken、issuer・audience を Cognito の画面と対応づけられる。

やること:

- OAuth2 の grant 種類を調べ、SPA が使うものを 1 つ選んで理由をメモする（公開ファイルにクライアントシークレットを書かない）
- OIDC の IdToken と AccessToken の役割の違いを整理する
- Day 26 / 37 で取ったトークンをデコードし、iss / aud / exp / sub を自分の言葉で説明する
- Cognito の User Pool / App Client / Hosted UI（使うなら）がロードマップのどの層に相当するか図にする（`web` / `api` / 外部 IdP）

完了条件:

- grant 名と「なぜこのアプリに合うか」を 2 文で言える
- IdToken と AccessToken を「フロント」「API」どちらに渡すか方針が 1 つ決まっている
- iss / aud を誤ると middleware が何を返すか（401）を説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

このアプリでは API の Bearer に載せるのはどちらのトークンですか。選んだ理由を書いてください。

翌日の入口: `web/src/providers/auth/` と Cognito のサインアップ設定

---

## Day 43 — サインアップとメール確認

目標: 画面から新規登録し、確認後に Day 28 と同じログイン導線に乗れる。

やること:

- Cognito でサインアップを許可する（ポリシー・必須属性は最小）
- サインアップ画面（メール・パスワード・確認コード入力）を `providers/auth` 周辺に足す
- 未確認ユーザーが todos を叩いたときの挙動（401 または案内画面）を 1 つ決める
- OpenAPI のエラー方針に沿い、本文に内部情報を出さない

完了条件:

- 新規ユーザーがメール確認まで完了できる
- 確認済みユーザーだけが一覧 API を 200 で取れる
- 未確認で API を叩いたとき、画面で次の操作が分かる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

メール確認前に API を守るのは、フロントだけ・API だけ・両方のどれにしましたか。理由も書いてください。

翌日の入口: Cognito のパスワードリセットと `web` の画面

---

## Day 44 — パスワードリセット

目標: 忘れたパスワードをコード付きフローで再設定できる。

やること:

- 「パスワードを忘れた」→ 確認コード → 新パスワードの画面を足す
- Cognito の ForgotPassword / ConfirmForgotPassword（または SDK 相当）を使う
- 成功後はログイン画面へ。自動サインインは任意（やるなら方針を 1 文で決める）
- 存在しないメールへの応答がアカウント列挙にならないよう、文言をそろえる

完了条件:

- テストユーザーでリセットが通る
- リセット後に旧パスワードではログインできない
- 画面文言がサインアップ・ログインと矛盾しない

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

アカウント列挙を避けるために、画面でどう振る舞わせましたか。

翌日の入口: `web/src/lib/cognito/` のトークン更新

---

## Day 45 — リフレッシュと期限切れ

目標: AccessToken / IdToken の期限切れ前後で、再ログインなしで API が叩ける（または切れたら分かる）。

やること:

- 保持しているトークンの exp を見て、期限前に refresh する方針を決める（Cognito の refresh または SDK の session）
- axios interceptor（または相当）で 401 が「期限切れ」か「権限なし」かを粗く分ける
- リフレッシュ失敗時はログイン画面へ。一覧が真っ白にならない表示を 1 つ入れる
- API 側は exp 検証を変えず、改ざん・期限切れトークンが 401 であることを再確認する

完了条件:

- 意図的に短い session にした（または exp を待った）あと、リフレッシュまたは再ログイン導線が動く
- ネットワークタブで refresh 後の Bearer が更新されている
- usecase / handler が refresh ロジックを持っていない（Web 側または Cognito SDK に閉じる）

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

リフレッシュトークンを localStorage に置いたか、sessionStorage / メモリか。選んだ理由を書いてください。

翌日の入口: `web/src/providers/auth/` のログアウト

---

## Day 46 — ログアウトと無効化

目標: ログアウト後にトークンが使われず、別端末方針を 1 つ説明できる。

やること:

- クライアント側で保持トークンを消すログアウトを実装する
- Cognito の Global Sign Out または RevokeToken を使うか決め、使うならボタンに繋ぐ
- ログアウト直後の todos が 401 になることをブラウザと curl で確認する
- 「サーバ側で JWT を即座に無効化できない」前提と、やれること（短い exp、refresh 破棄、Global Sign Out）をメモする

完了条件:

- ログアウト後、同じタブで戻る操作をしても一覧が取れない
- Global Sign Out を選んだ場合、別ブラウザのセッションへの影響を一度確認した
- README ではなく自分用メモで「無効化の限界」を 3 行書いた（公開面にプール ID を書かない）

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

ステートレス JWT だけのとき、盗まれたトークンを「即無効化」できない理由を書いてください。

翌日の入口: App Client 設定と Vite 環境変数

---

## Day 47 — SPA セキュリティ（PKCE・保存・XSS）

目標: 公開クライアントで secret を置かず、トークン保存のトレードオフを説明できる。

やること:

- Cognito App Client が PKCE 対応か確認し、Hosted UI / 認可コードフローを使うなら PKCE を有効にする（自前 SDK だけなら「使わない理由」を 1 文）
- CSP または最低限、インライン script を増やさない方針を確認する
- `document` にトークンを書かない。React state / memory / storage の選び直しをするなり理由を残す
- `.env` と CloudFront ビルド時変数にクライアントシークレットを入れていないことを確認する

完了条件:

- リポジトリ内にクライアントシークレットがない（grep で確認した）
- PKCE または「公開クライアントで secret 不要」の説明ができる
- XSS で Token が読まれるリスクと、自分の保存場所の関係を説明できる

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

httpOnly Cookie を使わず localStorage / memory を使う場合の弱点を 1 つ書いてください。

翌日の入口: `api/pkg/infra/auth/` と OpenAPI

---

## Day 48 — API の claims とテスト拡張

目標: `sub` 以外の claim を足すなら層を汚さず、認証まわりの回帰テストを厚くする。

やること:

- 必要なら Cognito グループまたは custom attribute を 1 つだけ足し、middleware で context に載せる（ビジネスルールは usecase へ）
- OpenAPI の securitySchemes と 401 / 403 の使い分けを整理する（存在を漏らすなら 404 は Day 29 のまま）
- Day 32 の auth テストに、期限切れ・不正 aud・未確認相当（モック claim）のケースを 1 つ以上足す
- E2E（Day 33）にサインアップまたはログアウトの 1 ステップを足す（本数は増やしすぎない）

完了条件:

- 新しい claim を handler の if 文に散らさず、context または AuthService 経由で usecase が `sub` を取れる
- `go test` と Web / E2E の認証関連が緑
- 401 と 404 の使い分けを自分の言葉で言える

振り返り（`/next-day` のあと、このチャットで答える。このファイルには書かない）:

403 を使わず 404 にしているエンドポイントと、401 を返すエンドポイントの違いを書いてください。

翌日の入口: なし（認証深掘り完了）。必要なら下の「全体完了後に足してよいもの」へ。

---

## 全体完了後に足してよいもの

Day 48 が終わるまで読まない。本線に載せず、層を壊さない範囲で 1 つずつ足す。

### 公開の穴

- nginx または Caddy を EC2 に置く（TLS 終端、API へのリバプロ）。ローカルの CORS 学習は残す
- CloudFront に独自ドメインと ACM の HTTPS
- API のレート制限と、エラー本文を増やさないままの構造化ログ
- Postgres のバックアップとリストア手順（ID は公開ファイルに書かない）

### 認証の次

Day 42–48 で扱う。ここには載せない。

### プロダクト

- 一覧のページネーション、フィルタ、ソート（先に OpenAPI を足す）
- 期限やメモ、ラベル機能など、ToDo の最小列以外を 1 つだけ足す
- 空・エラーのあとに、オフラインや再試行の表示

### 品質と運用

- staging を prod と分ける（プール、バケット、EC2 を混ぜない）
- ECS + ALB + RDS は短時間ラボ。作り終わったら破棄する。常時起動しない

やらない方がよいもの: 本線の層をまたぐ巨大な管理画面、課金を無視した常時 ALB / NAT / RDS。

---

## 進捗

- [x] Day 1 ディレクトリ骨格
- [x] Day 2 PostgreSQL
- [x] Day 3 API health
- [x] Day 4 Vite + MUI
- [x] Day 5 Makefile
- [x] Day 6 OpenAPI health
- [x] Day 7 OpenAPI todos
- [x] Day 8 API コード生成
- [x] Day 9 Web コード生成
- [x] Day 10 Swagger UI
- [x] Day 11 マイグレーション
- [x] Day 12 repository
- [x] Day 13 repository テスト
- [x] Day 14 domain / usecase
- [x] Day 15 handler / registry
- [x] Day 16 handler テスト
- [x] Day 17 curl CRUD
- [x] Day 18 一覧 UI
- [x] Day 19 作成 UI
- [x] Day 20 更新・削除
- [x] Day 21 Query / features
- [x] Day 22 空とエラー
- [x] Day 23 Web 単体テスト
- [x] Day 24 HS256 JWT
- [x] Day 25 Web Bearer
- [x] Day 26 LocalStack User Pool
- [x] Day 27 JWKS 検証
- [x] Day 28 ログイン画面
- [x] Day 29 所有者分離
- [x] Day 30 バリデーション / CORS / ヘッダ
- [x] Day 31 usecase テスト
- [x] Day 32 auth middleware テスト
- [x] Day 33 E2E
- [x] Day 34 format / lint / 型チェック
- [x] Day 35 GitHub Actions
- [x] Day 36 請求アラーム / IAM
- [x] Day 37 実 Cognito
- [x] Day 38 S3 / CloudFront
- [x] Day 39 安価ホスト
- [x] Day 40 OIDC デプロイ
- [x] Day 41 費用確認と破棄
- [x] Day 42 OAuth2 / OIDC の地図
- [ ] Day 43 サインアップとメール確認
- [ ] Day 44 パスワードリセット
- [ ] Day 45 リフレッシュと期限切れ
- [ ] Day 46 ログアウトと無効化
- [ ] Day 47 SPA セキュリティ
- [ ] Day 48 API claims とテスト拡張
