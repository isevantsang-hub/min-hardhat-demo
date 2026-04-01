# Hardhat Solidity 基础项目

这是一个最小可运行的 Hardhat 项目，包含基础的以太坊生态功能：

- `SimpleWallet` 合约支持收款（`receive` / `deposit`）
- 查询合约 ETH 余额（`getBalance`）
- 仅所有者可提取 ETH（`withdraw`）
- 包含部署脚本与基础测试
- 包含一键演示脚本（部署 + 存款 + 提款）

## 安装

```bash
npm install
```

## 编译

```bash
npm run compile
```

## 测试

```bash
npm test
```

## 本地部署（Hardhat 内置网络）

```bash
npm run deploy:local

## 一键演示 ETH 交互

```bash
npm run demo:local
```

## 启动本地链（可选）

```bash
npm run node
```
```

## 目录结构

- `contracts/SimpleWallet.sol`: 示例合约
- `scripts/deploy.js`: 部署脚本
- `scripts/demo.js`: 演示 ETH 交互流程
- `test/SimpleWallet.js`: 测试用例
- `hardhat.config.js`: Hardhat 配置

## 说明

首次运行编译/测试时，Hardhat 会下载 Solidity 编译器版本（如 0.8.24）。如果网络受限，请先确保可访问编译器下载源后再执行 `npm run compile` 或 `npm test`。
