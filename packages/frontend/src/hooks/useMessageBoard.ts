import { useCallback, useMemo, useState } from 'react';
import { BrowserProvider, Contract } from 'ethers';
import { contractConfig } from '../config/contract';
import { messageBoardAbi } from '../lib/messageBoardAbi';

export function useMessageBoard(account: string) {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [txHash, setTxHash] = useState('');

  const canUseContract = useMemo(
    () => !!account && !!contractConfig.address,
    [account],
  );

  const getContract = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error('Wallet provider not found.');
    }

    if (!contractConfig.address) {
      throw new Error('Set VITE_CONTRACT_ADDRESS in the frontend environment.');
    }

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new Contract(contractConfig.address, messageBoardAbi, signer);
  }, []);

  const loadMessage = useCallback(async () => {
    if (!canUseContract) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const contract = await getContract();
      const onchainMessage = (await contract.message()) as string;
      setMessage(onchainMessage);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Failed to load message.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [canUseContract, getContract]);

  const updateMessage = useCallback(
    async (nextMessage: string) => {
      if (!canUseContract) {
        return;
      }

      setIsSubmitting(true);
      setError('');
      setTxHash('');

      try {
        const contract = await getContract();
        const tx = await contract.setMessage(nextMessage);
        setTxHash(tx.hash as string);
        await tx.wait();
        await loadMessage();
      } catch (writeError) {
        setError(
          writeError instanceof Error
            ? writeError.message
            : 'Failed to send transaction.',
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [canUseContract, getContract, loadMessage],
  );

  return {
    canUseContract,
    message,
    isLoading,
    isSubmitting,
    error,
    txHash,
    loadMessage,
    updateMessage,
  };
}
