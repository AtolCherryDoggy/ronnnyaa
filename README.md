# ronnnyaa

마작커뮤

나루(https://pong.naru.pub)에서 여는 마작 커뮤니티입니다.
[커뮹!](https://github.com/commu-ng/web)을 고친
[0W1DD/CM_test](https://github.com/0W1DD/CM_test)(커밋 a316d15)를 2026-12-26에
복사해 고쳐 쓰고 있습니다. 라이선스는 원본과 같은 AGPL-3.0입니다([LICENSE](LICENSE)).

나루는 `main` 브랜치의 `dist/` 폴더를 배포합니다. 코드를 고치면 `pnpm build`로
`dist/`를 다시 만들어 함께 커밋하세요.

아래는 원본의 설명입니다.

---

# 커뮹! (Commung!)

[커뮹!](https://github.com/limeburst/commu-ng) as one community on a
[Naru](https://naru.pub) site, using Naru SDK 1.1.0: commung's React app
as the site's pages, and commung's API as the site's own code (`_naru/`)
over the site's SQLite tables. Naru provides the accounts, image storage,
push notifications (the Naru app) and hosting.

How it is built, and what Naru limits: [docs/architecture.md](docs/architecture.md).

## Opening the community

1. Deploy (below) to a Naru site; the tables are made by `_naru/migrations/`.
2. Open `/admin` on the site, sign in as the site's owner, and fill in the
   community's name and dates.
3. Sign in as a member too, and connect it as the community's owner
   (운영자로 연결), with your first profile.
4. Members sign in with their Naru accounts and apply at `/apply`; the
   owner and moderators review applications at `/admin/applications`.

## Development

```bash
pnpm install
pnpm test        # the site's code on node:sqlite
pnpm typecheck
pnpm build       # dist/: what Naru publishes
```

Try it on a local Naru: `pnpm naru-dev dist --site commung`. The end-to-end
smoke test runs the built site there with Chromium:
`PLAYWRIGHT_MODULE=<playwright>/index.mjs node tests/e2e.mjs`.

`landing/` is commung.naru.pub, the landing page and installation guide.
Pushes to the `naru` branch of `commu-ng/web` publish the app as the 커뮹!
template and deploy `landing/` to the Naru site
`commung` from GitHub Actions.

## License

AGPL-3.0, as commung.
