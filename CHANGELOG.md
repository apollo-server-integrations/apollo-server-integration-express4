# @as-integrations/express4

## 2.0.0

### Major Changes

- [#41](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/41) [`3058e68`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/3058e686a5bde910ce0ff969f16a867e86b611e9) Thanks [@glasser](https://github.com/glasser)! - This package now requires Apollo Server v6 and Node.js v22.18 or later. Like Apollo Server, it is supported only on versions of Node.js in Active or Maintenance LTS, and a minor release may drop support for a Node.js major version once it reaches end-of-life. Stay on v1 of this package to use Apollo Server v4 or v5.
  
  This package supports the new Apollo Server v6 `AbortSignal` feature: GraphQL execution can stop early if the HTTP client disconnects.

### Patch Changes

- [#43](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/43) [`f9e1725`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/f9e1725178f10be69604e3bfd7bb18b3ea438e55) Thanks [@glasser](https://github.com/glasser)! - The `@apollo/server` peer dependency range is now `^6.0.0`, matching the Apollo Server 6 release.

- [#41](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/41) [`3058e68`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/3058e686a5bde910ce0ff969f16a867e86b611e9) Thanks [@glasser](https://github.com/glasser)! - The middleware function is now a named function, for improved stack traces and other observability.

## 2.0.0-alpha.0

### Major Changes

- [#41](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/41) [`3058e68`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/3058e686a5bde910ce0ff969f16a867e86b611e9) Thanks [@glasser](https://github.com/glasser)! - This package now requires Apollo Server v6 and Node.js v22.18 or later. Like Apollo Server, it is supported only on versions of Node.js in Active or Maintenance LTS, and a minor release may drop support for a Node.js major version once it reaches end-of-life. Stay on v1 of this package to use Apollo Server v4 or v5.
  
  This package supports the new Apollo Server v6 `AbortSignal` feature: GraphQL execution can stop early if the HTTP client disconnects.

### Patch Changes

- [#41](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/41) [`3058e68`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/3058e686a5bde910ce0ff969f16a867e86b611e9) Thanks [@glasser](https://github.com/glasser)! - The middleware function is now a named function, for improved stack traces and other observability.

## 1.1.2

### Patch Changes

- [#19](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/19) [`8f9dd47`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/8f9dd4765e2786ef44f239237aa673f3b57a629c) Thanks [@glasser](https://github.com/glasser)! - Allow both v4 and v5 of `@apollo/server` as a peer dependency (but not the RC supported by v1.1.1).

## 1.1.1

### Patch Changes

- [#16](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/16) [`e305db6`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/e305db61182a72999144d62b70eab2a99a40660c) Thanks [@glasser](https://github.com/glasser)! - Allow `@apollo/server@5.0.0-rc.0` as a peer dependency.

## 1.1.0

### Minor Changes

- [#12](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/12) [`84a09dd`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/84a09ddba77467ea0e7ba4fdec449ad60356f9da) Thanks [@glasser](https://github.com/glasser)! - The package is now built for both CJS and ESM, instead of only for CJS; this is the same build approach taken by `@apollo/server`. This provides better compatibility with ESM-based build systems.

## 1.0.0

### Major Changes

- [#5](https://github.com/apollo-server-integrations/apollo-server-integration-express4/pull/5) [`f2a3669`](https://github.com/apollo-server-integrations/apollo-server-integration-express4/commit/f2a3669db1273ac1bb4575fc417a1d291b15c0c4) Thanks [@glasser](https://github.com/glasser)! - Initial release
