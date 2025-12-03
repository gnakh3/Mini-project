import { useNavigate } from "react-router-dom";

type NewsItem = { 
  bg: string;
  title: string;
  game: string;
  date: string;
  id: string;
};

type NewsProps = { 
  news: NewsItem[];
};

const News = ({ news }: NewsProps) => {
  const navigate = useNavigate();

  const handleNewsClick = (id: string) => {
    navigate(`/news/${id}`);
  };

  return (
    <div className="w-full flex flex-col items-center pt-28 px-5 sm:px-10">
      <h2 className="text-[48px] font-extrabold w-[75vw] pb-10">Últimas Notícias</h2>
      <div className="hidden lg:flex w-[75vw] gap-10">
        <div
          className="flex-1 bg-[#020202] rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => handleNewsClick(news[0].id)}
        >
          <img
            src={news[0].bg}
            alt="Game Poster"
            className="h-[352px] w-full object-cover object-top rounded-t-2xl"
          />
          <div className="px-8 py-5 flex flex-col gap-[5px]">
            <div className="text-[32px]">{news[0].title}</div>
            <div className="flex justify-between text-[#797979] w-[320px]">
              <span>{news[0].game}</span>
              <span>{news[0].date}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-10 w-[260px] flex-shrink-0">
          {news.slice(1).map((item) => (
            <div
              key={item.id}
              className="h-56 bg-[#020202] rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => handleNewsClick(item.id)}
            >
              <img
                src={item.bg}
                alt="Game Poster"
                className="h-[142px] w-full object-cover object-top rounded-t-2xl"
              />
              <div className="px-3 py-2 flex flex-col gap-1">
                <div className="text-[13px]">{item.title}</div>
                <div className="flex justify-between text-[#797979] text-[12px] w-[226px]">
                  <span>{item.game}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap lg:hidden gap-5 justify-center w-full max-w-[1160px]">
        {news.map((item) => (
          <div
            key={item.id}
            className="w-full sm:w-[300px] h-56 bg-[#020202] rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => handleNewsClick(item.id)}
          >
            <img
              src={item.bg}
              alt="Game Poster"
              className="h-[142px] sm:h-[160px] w-full object-cover object-top rounded-t-2xl"
            />
            <div className="px-3 py-2 flex flex-col gap-1">
              <div className="text-[13px]">{item.title}</div>
              <div className="flex justify-between text-[#797979] text-[12px] w-full">
                <span>{item.game}</span>
                <span>{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
