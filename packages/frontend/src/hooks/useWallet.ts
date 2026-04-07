import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrowserProvider } from 'ethers';

type WalletState = {
  account: string;
  chainId: number | null;
};

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    account: '',
    chainId: null,
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');

  const hasProvider = typeof window !== 'undefined' && !!window.ethereum;

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setError('MetaMask (or an EIP-1193 wallet) is required.');
      return;
    }

    setIsConnecting(true);
    setError('');

    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = (await provider.send(
        'eth_requestAccounts',
        [],
      )) as string[];
      const network = await provider.getNetwork();

      setState({
        account: accounts[0] || '',
        chainId: Number(network.chainId),
      });
    } catch (connectError) {
      setError(
        connectError instanceof Error
          ? connectError.message
          : 'Failed to connect wallet.',
      );
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({ account: '', chainId: null });
  }, []);

  useEffect(() => {
    if (!window.ethereum?.on) {
      return;
    }

    const handleAccountsChanged = (accounts: unknown) => {
      const parsed = Array.isArray(accounts) ? (accounts as string[]) : [];
      setState((previous) => ({ ...previous, account: parsed[0] || '' }));
    };

    const handleChainChanged = (chainHex: unknown) => {
      if (typeof chainHex === 'string') {
        setState((previous) => ({
          ...previous,
          chainId: parseInt(chainHex, 16),
        }));
      }
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum?.removeListener?.(
        'accountsChanged',
        handleAccountsChanged,
      );
      window.ethereum?.removeListener?.('chainChanged', handleChainChanged);
    };
  }, []);

  const shortAccount = useMemo(() => {
    if (!state.account) {
      return '';
    }

    return `${state.account.slice(0, 6)}...${state.account.slice(-4)}`;
  }, [state.account]);

  return {
    account: state.account,
    chainId: state.chainId,
    shortAccount,
    hasProvider,
    isConnecting,
    error,
    connect,
    disconnect,
  };
}
