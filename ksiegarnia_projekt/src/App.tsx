import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.css";
import Books from './books.json';

interface BookProps{
  id : string;
  title : string;
  coverImg : string;
  discountedPrice : any;
  originalPrice : number;
  authors : string[];
  category : string;
  carrier : string;
  availableCopies : number;
  addToCartFuncRef: (id : string) => void;
}

interface CartItemProps{
  id : string,
  title : string,
  coverImg : string,
  originalPrice : number,
  count : number,
  addItemToCartFuncRef: (id : string) => void;
  decreaseItemFromCartRef: (id : string) => void;
}

function Book( { id, title, coverImg, discountedPrice, originalPrice, authors, category, carrier, availableCopies, addToCartFuncRef } : BookProps ){
  return(
    <div className="col-6 col-md-4 col-xl-3">
      <article className="card h-100 shadow-sm">
        <img
          src={coverImg}
          className="card-img-top"
          alt="tytuł_książki"
          style={ { height: "190px", objectFit: "scale-down" }}
        />

      <div className="card-body">
        <small className="text-secondary">
          {category}
        </small>

        <h6 className="card-title mt-1">
            {title}
        </h6>

        <p className="text-secondary small mb-2">
          {authors.map(author => <> {author} <br/> </> )}
        </p>

        <h6 className="text-primary">
          <s className="text-danger">
            {originalPrice} zł
          </s>
          {discountedPrice && <> {discountedPrice}</> }
        </h6>

        <p className="text-secondary small mb-1">
          Dostępne {availableCopies} sztuk
        </p>

        <div className="d-flex gap-1">
          <button className="btn btn-primary btn-sm flex-grow-1" onClick={() => addToCartFuncRef(id)}>
            Dodaj do koszyka
          </button>
        </div>
      </div>
      </article>
    </div>
  );
}

function CartItem( { id, title, coverImg, originalPrice, count, addItemToCartFuncRef, decreaseItemFromCartRef } : CartItemProps){
  return(
    <article className="d-flex gap-2 border-bottom py-2">
      <img src={coverImg}
        className="rounded"
        style={ { width: "55px", height: "65px", objectFit: "scale-down" }}
        alt="tytuł_książki"
      />

      <div className="flex-grow-1">
        <div className="small fw-bold">
          {title}
        </div>

        <div className="small text-primary">
            {originalPrice.toFixed(2)}
        </div>

        <div className="d-flex align-items-center justify-content-between mt-1">
          <div className="btn-group btn-group-sm">
            <button className="btn btn-outline-secondary" onClick={() => decreaseItemFromCartRef(id)}>
              -
            </button>

            <button className="btn btn-light" disabled>
              {count}
            </button>

            <button className="btn btn-outline-secondary" onClick={() => addItemToCartFuncRef(id)}>
              +
            </button>
          </div>

          <button className="btn btn-link text-danger p-0">
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </article>
  );
}

function App() {

  let itemCartStart: {
    [key : string] : number
  } = {
    "" : 0,
  };

  const [searchFilter, changeSearchFilter] = useState("");
  const [Filter, setFilter] = useState("");
  const [cartItems, setCartItems] = useState(itemCartStart);

  function calcualteCartPrice(){
    let cartBooks = Books.filter(book => checkIfBookIsInCart(book.id));
    let sum = 0;

    for(let i = 0;i < cartBooks.length;i++){
      sum += cartBooks[i].originalPrice;
    }

    return sum;
  }

  function checkIfBookIsInCart(id : string){
    if(!isNaN(cartItems[id])){ return true; }
    else{ return false; }
  }

  function checkIfBookHasCorrectCategory(category : string){
    if(Filter == ""){
      return true;
    }
    else if(category == Filter){
      return true;
    }
    else{
      return false;
    }
  }

  function addItemToCart(id: string){
    let tmpCartItems = cartItems;

    if(!isNaN(tmpCartItems[id])){
      tmpCartItems[id] += 1;
    }
    else{
      tmpCartItems[id] = 1;
    }
    setCartItems(tmpCartItems);
    console.log(tmpCartItems);
  }

  function decreaseItemFromCart(id: string){
    let tmpCartItems = cartItems;
    tmpCartItems[id] -= 1;
    setCartItems(tmpCartItems);
  }

  return (
    <main>
      <div>
      {/* <!-- ===========================================================
                              CZĘŚĆ NAGŁÓWKOWA
      ============================================================ --> */}

      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <i className="bi bi-book-half me-2"></i>
            e-Księgarnia
          </a>

          <button className="btn btn-outline-light position-relative">
            <i className="bi bi-cart3"></i>
            <span id="headerCount" className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"> 3</span>
          </button>
        </div>
      </nav>

      <div className="container py-4">
        <div className="row g-4">
          {/* <!-- =======================================================
                                  CZĘŚĆ GŁÓWNA
          ======================================================== --> */}
          <main className="col-lg-9">

            {/* <!-- Wyszukiwarka i filtry --> */}

            <section className="card mb-3">
              <div className="card-body">
                <div className="input-group mb-3">
                  <input
                    type="text"
                    id="searchInput"
                    className="form-control"
                    placeholder="Szukaj książki po tytule..."
                    onChange={(e) => changeSearchFilter(e.target.value)}
                  />

                  <button className="btn btn-secondary">
                    <i className="bi bi-x"></i>
                  </button>
                </div>

                <div id="categoryFilter" className="btn-group flex-wrap" role="group">
                  <button onClick={() => setFilter("")}>Wszystkie</button>
                  <button onClick={() => setFilter("rozwój osobisty")}>Rozwój osobisty</button>
                  <button onClick={() => setFilter("informatyka")}>Informatyka</button>
                  <button onClick={() => setFilter("komiksy")}>Komiksy</button>
                  <button onClick={() => setFilter("psychologia")}>Psychologia</button>
                  <button onClick={() => setFilter("finanse")}>Finanse</button>
                  <button onClick={() => setFilter("zarządzanie")}>Zarządzanie</button>
                  <button onClick={() => setFilter("biznes")}>Biznes</button>
                  <button onClick={() => setFilter("marketing")}>Marketing</button>
                  <button onClick={() => setFilter("ekonomia")}>Ekonomia</button>
                </div>
              </div>
            </section>

            <section id="bookGrid" className="row g-3">
              <h2>Książki (liczba_wyświetlanych_książek)</h2>

              {Books
              .filter(book => checkIfBookHasCorrectCategory(book.category))
              .filter(book => book.title.includes(searchFilter))
              .map(book => <Book
                id={book.id}
                title={book.title}
                coverImg={book.coverImg}
                discountedPrice={book.discountedPrice}
                originalPrice={book.originalPrice}
                authors={book.authors}
                category={book.category}
                carrier={book.carrier}
                availableCopies={book.availableCopies}
                addToCartFuncRef={addItemToCart}
              />)}
            </section>
          </main>
          <aside className="col-lg-3">
            <div className="card sticky-top" style={ { top: "15px" }}>
              <header className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Twój koszyk</h5>

                <button className="btn btn-link btn-sm text-secondary">Wyczyść</button>

              </header>
              <div className="card-body">
          
                <section id="cartItems">                 
                  {Books
                  .filter(book => checkIfBookIsInCart(book.id))
                  .map(book  => <CartItem
                    id={book.id}
                    title={book.title}
                    coverImg={book.coverImg}
                    originalPrice={book.originalPrice}
                    count={cartItems[book.id] }
                    addItemToCartFuncRef = {addItemToCart}
                    decreaseItemFromCartRef = {decreaseItemFromCart}
                  />)}

                  {Object.keys(cartItems).length == 1 && <div className="text-center text-secondary py-4">
                    <i className="bi bi-cart3 fs-1"></i>
                    <p className="mb-0">Twój koszyk jest pusty!</p>
                  </div>}            
                </section>
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>Wartość koszyka:</span>
                  <span id="subtotalPrice">{calcualteCartPrice().toFixed(2)} zł</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Rabat:</span>
                  <span id="discountAmount">0.00 zł</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Koszty dostawy:</span>
                  <span id="shippingCost">0.00 zł</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Do zapłaty:</span>
                  <span id="totalPrice">{calcualteCartPrice().toFixed(2)} zł</span>
                </div>

                <button id="cartCheckout" className="btn btn-primary w-100"> Zapłać</button>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </div>
    </main>
  )
}

export default App