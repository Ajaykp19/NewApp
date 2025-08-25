import React, { Component } from 'react';
import NewsItems from './NewsItems';

export class News extends Component {

    constructor (){
        super();
        console.log("Hello I am constructor from news component:");
        this.state = {
            articles: [],
            loading: false,
            page: 1,
            totalResults: 0
            
        }
    }

    async componentDidMount(){
        let url = "https://newsapi.org/v2/top-headlines?country=in&apiKey=73a60ce443374ec0b69f81e8f0c7fe70";
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData);
        this.setState({articles: parsedData.articles, totalResults: parsedData.totalResults});

    }
    changeToNext = async ()=>{
      // console.log("next");
      if(Math.ceil(this.state.totalResults/20)>=this.state.page+1)
      {
        let url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=73a60ce443374ec0b69f81e8f0c7fe70&pageSize=20&page=${this.state.page+1}`;
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData);
        this.setState({
        page: this.state.page+1,
        articles: parsedData.articles
      })
      }
      
    }

    changeToPre = async ()=>{
      console.log("previous");
      if(this.state.page!==1)
      {

      let url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=73a60ce443374ec0b69f81e8f0c7fe70&pageSize=20&page=${this.state.page-1}`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      this.setState({
        page: this.state.page-1,
        articles: parsedData.articles
      })
      }
    }


  render() {
    return (
      <div className='container my-4'>
        <h1>NewsMonkey - Top Headlines</h1>
        <div className="row" >
        {this.state.articles.map((element)=>{
            return<div className="col-md-4" key={element.url}>
                <NewsItems title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url}></NewsItems></div>
        })}
        </div>
        <div className="botton d-flex justify-content-between" >
        <button disabled={this.state.page<=1} type="button" onClick={this.changeToPre} className="btn btn-dark">&larr; Previous</button>
        <button  type="button" onClick={this.changeToNext} className="btn btn-dark">Next &rarr;</button>
        </div>
      </div>
    );
  }
}

export default News;

//disabled={this.state.page===2}
//you can use this when you know the number of pages the api will take to display data and add this attribute to the next button to be disabled.