import { Component } from "react";
class ArticlesView extends Component {
    state = {articles: []}

    componentDidMount() {
        fetch('https://newsapi.org/v2/everything?q=ukraine&pageSize=5&page=1&apiKey=3265fcd825514c12a8ea3111a4277a6f')
            .then(response => response.json())
            .then(articles => this.setState(articles))
    }

    render() {
        const {articles} = this.state;

        return (
        <>
        {articles && <ul>{articles.map(({title, url}) => (<li key={title}>
            <a href={url}>{title}</a>
            </li>
            )) }

            </ul>}
            </>
        )
    }

}
 export default ArticlesView;