import weatherImg from "./assets/spy_carousel.png";
import onePieceImg from "./assets/One-piece.png";
import borutoImg from "./assets/boruto-naruto-next-generations.png";
import spyImg from "./assets/spy_card.png";
import titanImg from "./assets/attackontitan.png";
import tsupasaImg from "./assets/captsu_card.png";
import aoashiImg from "./assets/aoashi_card.png";

export const MOVIES = [
  {
    id: "1",
    movieName: "Weather With You",
    description:
      "Mùa hè năm đầu cấp Ba, Hodaka bỏ nhà ra đi. Cậu từ một hòn đảo xa xôi hẻo lánh đến Tokyo, nhưng sau đó nhanh chóng rơi vào cảnh túng thiếu và phải sống chuỗi ngày cô đơn. Nhưng cuối cùng cậu đã tìm được công việc: viết bài cho một tạp chí huyền bí. Sau khi cậu bắt đầu công việc, mưa cứ rơi mãi rơi mãi không thôi. Ở một góc thành phố đông đúc và nhộn nhịp, Hodaka đã gặp thiếu nữ tên Hina.",
    image: weatherImg,
    episode: "01",
  },
  {
    id: "2",
    movieName: "One Piece",
    description:
      "One Piece là bộ truyện tranh dành cho thiếu niên của tác giả nổi tiếng Oda Eiichiro. Phim Đảo Hải Tặc mở đầu câu chuyện bằng cảnh xử tử vua hải tặc Gol D. Roger. Trước khi chết ông đã tiết lộ rằng mình có một kho báu được giấu ngoài biển. Nếu ai tìm thấy kho báu thì chúng sẽ thuộc về người đó.",
    image: onePieceImg,
    episode: "1018",
  },
  {
    id: "3",
    movieName: "Boruto: Naruto Next Generations",
    description:
      "Boruto: Naruto Next Generations kể về thế hệ sau của Naruto. Nhân vật chính lần này là Uzumaki Boruto, con trai của Uzumaki Naruto và Hyuga Hinata. Đồng hành cùng Boruto là Sarada Uchiha, con gái của Sasuke Uchiha và Sakura Haruno, cùng với Mitsuki – con của Orochimaru.",
    image: borutoImg,
    episode: "250",
  },
  {
    id: "4",
    movieName: "Spy X Family",
    description:
      "Phần phim điện ảnh của series anime nổi tiếng Spy x Family. Loid Forger quyết định giúp con gái Anya chiến thắng trong cuộc thi nấu ăn tại Học viện Eden. Nhưng từ đây, gia dịch Forger phát hiện ra bí mật kinh hoàng ảnh hưởng đến hòa bình thế giới.",
    image: spyImg,
    episode: "07",
  },
  {
    id: "5",
    movieName: "Shingeki no kyojin",
    description:
      "Câu chuyện tập trung vào một nền văn minh bên trong ba bức tường đồ sộ, nơi được cho là duy nhất mà nhân loại còn tồn tại. Ba bức tường được đặt tên theo tên ba người con gái của vị vua đầu tiên: Maria, Rose và Sina.",
    image: titanImg,
    episode: "28",
  },
  {
    id: "6",
    movieName: "Captain Tsubasa",
    description:
      "Tsubasa Oozora khi còn nhỏ đã thoát chết nhờ một quả bóng bất ngờ, điều đó thúc đẩy cậu trở thành fan hâm mộ bóng đá. Câu chuyện tập trung vào các trận đấu hấp dẫn. Đây là bản làm lại của 'Tsubasa Giấc mơ sân cỏ' với nhiều chi tiết mới.",
    image: tsupasaImg,
    episode: "28",
  },
  {
    id: "7",
    movieName: "Ao Ashi",
    description:
      "Ashito Aoi là cầu thủ bóng đá trẻ đầy khát vọng đến từ một thị trấn nông thôn. Hy vọng vào trường trung học giỏi tan vỡ khi anh gây ra sự cố trong trận đấu quan trọng – nhưng anh lại lọt vào mắt xanh của một người từ Tokyo.",
    image: aoashiImg,
    episode: "28",
  },
];

export default function MainContent({ selectedMovie, onSelectMovie }) {
  return (
    <div className="main-content">
      <h2 className="explore-title">Explore</h2>
      <p className="explore-subtitle">What are you gonna watch today ?</p>

      <div className="banner">
        <img
          src={selectedMovie.image}
          alt={selectedMovie.movieName}
          className="banner-img"
        />
        <div className="banner-overlay" />
        <div className="banner-info">
          <h3 className="banner-title">{selectedMovie.movieName}</h3>
          <p className="banner-desc">{selectedMovie.description}</p>
        </div>
      </div>

      <h2 className="section-title">New Release</h2>
      <div className="movie-grid">
        {MOVIES.filter((movie) => movie.id !== "1")
          .map((movie) => (
            <div
              key={movie.id}
              className="movie-card group"
              onClick={() => onSelectMovie(movie)}
            >

              <div className="movie-card-img-wrapper">
                <img
                  src={movie.image}
                  alt={movie.movieName}
                  className="movie-card-img"
                />
                <div className="movie-card-overlay" />
              </div>
              <div className="movie-card-info">
                <p className="movie-card-ep">Episode {movie.episode}</p>
                <p className="movie-card-name">{movie.movieName}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}