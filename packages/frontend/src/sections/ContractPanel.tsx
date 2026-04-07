import { useEffect, useState } from 'react';
import { contractConfig } from '../config/contract';
import { useMessageBoard } from '../hooks/useMessageBoard';
import { useWallet } from '../hooks/useWallet';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function ContractPanel() {
  const wallet = useWallet();
  const contract = useMessageBoard(wallet.account);
  const [nextMessage, setNextMessage] = useState('');

  useEffect(() => {
    if (wallet.account) {
      void contract.loadMessage();
    }
  }, [wallet.account, contract]);

  const unsupportedNetwork =
    wallet.chainId !== null &&
    wallet.chainId !== contractConfig.supportedChainId;

  return (
    <section className="panel-wrap">
      <Card className="panel">
        <div className="panel-head">
          <h2>MessageBoard Contract</h2>
          <div className="panel-meta">
            {wallet.account ? (
              <Badge
                label={`Connected: ${wallet.shortAccount}`}
                tone="success"
              />
            ) : null}
            {unsupportedNetwork ? (
              <Badge label="Wrong network" tone="warning" />
            ) : null}
          </div>
        </div>

        <p className="contract-address">
          Contract:{' '}
          {contractConfig.address || 'Set VITE_CONTRACT_ADDRESS in .env'}
        </p>

        <div className="actions-row">
          {!wallet.account ? (
            <Button onClick={wallet.connect} disabled={wallet.isConnecting}>
              {wallet.isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
          ) : (
            <Button variant="ghost" onClick={wallet.disconnect}>
              Disconnect
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={() => void contract.loadMessage()}
            disabled={
              !wallet.account || contract.isLoading || unsupportedNetwork
            }
          >
            {contract.isLoading ? 'Refreshing...' : 'Refresh Message'}
          </Button>
        </div>

        <label className="input-label" htmlFor="message-input">
          On-chain message
        </label>
        <textarea
          id="message-input"
          className="message-input"
          rows={4}
          value={nextMessage}
          onChange={(event) => setNextMessage(event.target.value)}
          placeholder="Type a new message to store on-chain"
          disabled={!wallet.account || unsupportedNetwork}
        />

        <div className="actions-row">
          <Button
            onClick={() => void contract.updateMessage(nextMessage)}
            disabled={
              !nextMessage.trim() ||
              !wallet.account ||
              contract.isSubmitting ||
              unsupportedNetwork
            }
          >
            {contract.isSubmitting
              ? 'Sending transaction...'
              : 'Update On-chain Message'}
          </Button>
        </div>

        <div className="result-block">
          <h3>Current message</h3>
          <p>{contract.message || 'No message loaded yet.'}</p>
        </div>

        {wallet.error ? <p className="feedback error">{wallet.error}</p> : null}
        {contract.error ? (
          <p className="feedback error">{contract.error}</p>
        ) : null}
        {contract.txHash ? (
          <p className="feedback success">Tx submitted: {contract.txHash}</p>
        ) : null}
      </Card>
    </section>
  );
}
