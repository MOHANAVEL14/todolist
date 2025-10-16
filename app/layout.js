"use client";
import "./globals.css";
import Link from "next/link";
import { Provider } from "react-redux";
import { store } from "./todo/store";
export default function RootLayout({ children }) {
  return (
    <Provider store={store}>
    <html lang="en">
      <body>
        <div className="nav">
            <div id="brand">
              <b>NEXT JS</b>
            </div>
            <div>
              <Link href="/" className='n'>Home</Link>
              <Link href="/about" className="n">About</Link>
              <Link href="/contact" className='n'>Contact</Link>
              <Link href="/users" className='n'>Users</Link>
              <Link href="/todo" className='n'>TodoList</Link>
            </div>
        </div>
        <main>{children}</main>
        <div className="foot">
          <p>&copy; 2025 YourCompany. All rights reserved.</p>
        </div>
      </body>
    </html>
    </Provider>
  );
}