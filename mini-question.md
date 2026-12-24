1. Parent font-size 20px, con có font-size 1.5em và padding 1em. Padding của con là 30px. Vì font-size của con bằng 1.5 x 20px = 30px. Padding của con bằng 1em, tức là bằng font-size của con, là bằng 30px

2. Mặc định sẽ bị co lại, vì có flex-shrink: 1. Thêm dòng flex-shrink: 0 để chúng không còn bị co lại.
