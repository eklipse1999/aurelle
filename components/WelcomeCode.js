'use client';

import { useStore } from './StoreProvider';

export default function WelcomeCode() {
  const { copy } = useStore();
  return (
    <>
      <h3>You are on the list</h3>
      <p>Here is your welcome code. Use it in your bag for 10% off.</p>
      <div className="code">
        <b>WELCOME10</b>
        <button className="pill lt" style={{ height: 40 }} onClick={() => copy('WELCOME10')}>Copy</button>
      </div>
    </>
  );
}
