import React from 'react';

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}
 