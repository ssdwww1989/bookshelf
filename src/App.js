import React, { Component } from 'react';
import './App.css';
import {Route} from 'react-router-dom'
import BookList from './BookList'
import * as BooksAPI from './BooksAPI'
import SearchBook from "./SearchBook";




class App extends Component {
    state = {
        wait:'waiting',
        books:[]
    }
    //获取所有图书
    componentDidMount(){
        BooksAPI.getAll().then((books)=>{
            this.setState({ books: books, wait: 'down' });
        })
    }
    //更新图书
    updateBook(targetbook) {
        // Call the API to persist the change
        BooksAPI.update(targetbook, targetbook.shelf).then(() => {
            // After the API call is successful, fetch the updated list of books
            // to ensure the state is in sync with the server.
            BooksAPI.getAll().then((books) => {
                this.setState({ books });
            });
        });
    }

    render() {
        return (
            <div>
                <Route exact path="/search" render={() =>(<SearchBook resBook ={this.state.books}  updateBook={this.updateBook.bind(this)}/>)}/>
                <Route exact path="/" render={() =>(<BookList  updateBook = {this.updateBook.bind(this)} books = {this.state.books} waitState={this.state.wait}/>)}/>

            </div>
        );
  }
}

export default App;
