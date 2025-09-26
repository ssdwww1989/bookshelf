import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import BookContent from './BookContent'
import * as BooksAPI from './BooksAPI';




class SearchBook extends Component{
    state = {
        query:'',
        books:[],
        searchstate:'nostart'
    }
    //搜索书本
    searchBook(query){//传入输入的query值
        const { resBook } = this.props; //获取传递的book状态
        const searchTxt = query; //获取输入的input值

        this.setState({ query: searchTxt, searchstate: 'searching' });

        if(searchTxt === ''){
            this.setState({ books: [], searchstate: 'nostart' });
            return;
        }

        BooksAPI.search(searchTxt, 20).then((searchedBooks) => { //搜索书库
            if (Array.isArray(searchedBooks) && searchedBooks.length > 0) {
                // Create a lookup map for faster shelf checking
                const shelfMap = new Map(resBook.map(book => [book.id, book.shelf]));

                const checkbooks = searchedBooks.map((book) => {
                    book.shelf = shelfMap.get(book.id) || 'none';
                    return book;
                });

                this.setState({ books: checkbooks, searchstate: 'searchdown' });
            } else {
                // Handle cases where search returns no results or an error
                this.setState({ books: [], searchstate: 'searchdown' });
            }
        });
    }

    render(){
        const {books,query} = this.state;
        const {updateBook} = this.props;
        return(
            <div className="search-books">
                <div className="search-books-bar">
                    <Link to="/" className="close-search">Close</Link>
                    <div className="search-books-input-wrapper">
                        <input value={query} type="text" placeholder="Search by title or author" onChange = {(event)=>this.searchBook(event.target.value)}/>
                    </div>
                </div>
                <div className="search-books-results">
                    {this.state.searchstate==='searching'  &&(
                        <div className="sk-folding-cube">
                            <div className="sk-cube1 sk-cube"></div>
                            <div className="sk-cube2 sk-cube"></div>
                            <div className="sk-cube4 sk-cube"></div>
                            <div className="sk-cube3 sk-cube"></div>
                        </div>
                    )}
                    {this.state.searchstate === 'searchdown' && books.length > 0 && (
                        <ol className="books-grid">
                            {books.map((book) => (
                                <BookContent key={book.id} book={book} updateBook={updateBook} />
                            ))}
                        </ol>
                    )}
                    {this.state.searchstate === 'searchdown' && books.length === 0 && (
                        <div className="search-results-empty">
                            <p>No books found matching your query.</p>
                        </div>
                    )}
                </div>
            </div>
        )
    }
}

export default SearchBook