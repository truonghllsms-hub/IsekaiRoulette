// The five origin forks inherit the result already played. Only the player can
// reopen the old adventure, and a save past that chapter stays on its own route.
function install(data) {
  const byId = new Map(data.events.map(e => [e.id, e]));
  const prefix = 'life_human_';
  const next = {soldier:'human_arc_soldier_3',servant:'human_arc_servant_2',thief:'human_cast_thief_2',
    half_beast:'human_arc_half_beast_2',cultist:'human_arc_cultist_2'};
  const tradition = origin => prefix + origin + '_adventure';
  for (const [origin, id] of Object.entries(next)) {
    const gate = byId.get(id).require;
    if (origin === 'cultist') gate.any = [{notFlags:['cultist_1_fled']}, {flags:[tradition(origin)]}];
    else gate.flags = [...(gate.flags || []), tradition(origin)];
  }

  function scene(key, require, text, choices, opts = {}) {
    const id = prefix + key;
    data.events.push({id, _file:'human-life-stories', races:['human'], pack:true, lifeChapter:true,
      require:{free:true,...require}, text, choices, ...opts});
    return id;
  }
  function fork(origin, key, flags, text, choices, contextText) {
    const adventure = choices.find(ch => ch.effects.flags.includes(tradition(origin)));
    if (origin === 'cultist') adventure.require = {fatherAlive:true};
    if (origin === 'thief') adventure.require = {motherAlive:true};
    if (origin === 'half_beast') adventure.require = {motherAlive:true,fatherAlive:true};
    return scene(key, {origin:'human_bg_' + origin, anyFlags:flags, notSeen:[next[origin]]}, text, choices,
      {weight:85, ...(contextText && {contextText})});
  }
  function later(key, previous, years, require, text, choices, contextText) {
    return scene(key, require, text, choices, {after:{id:previous,years}, ...(contextText && {contextText})});
  }
  const take = (label,text,flag) => ({label,text,moment:label,effects:{flags:[flag]}});
  const end = (label,text,epilogue) => ({label,text,moment:label,epilogue});
  const has = flag => ({flags:[flag]});
  const when = (require,text) => ({require,text});

  // Con binh nhì Tuyến Đầu
  const enlist = byId.get('human_arc_soldier_2');
  enlist.text = 'Lá thăm đẩy bạn vào đội Tiên Phong. {mother} đặt một gói thuốc giả bệnh vào tay bạn. Ngoài sân, Nerin nhà bên đang khâu lại chiếc cúc áo hình hạt đậu. Hai đứa hẹn ai về trước sẽ ghé báo tin cho nhà kia.';
  enlist.choices[1].text = 'Bạn trả gói thuốc, đeo thanh kiếm mẻ rồi ra xếp hàng cạnh Nerin. Cậu bứt đầu chỉ thừa trên áo bằng răng.';
  enlist.recall = [
    {flags:['sold_2_enlisted'],text:'Bạn vẫn nhớ chiếc cúc áo Nerin khâu trong buổi chờ gọi tên.'},
    {flags:['sold_2_punished'],text:'Bạn đã bị áp ra sân điểm quân. Chính Nerin chừa chỗ cho bạn trong hàng.'},
    {flags:['sold_2_draft_dodger'],text:'Nerin ngoái lại nhìn bạn lần cuối ở sân điểm quân. Hai nhà còn lời hẹn báo tin.'},
  ];
  const shirt = fork('soldier','soldier_shirt',['sold_2_enlisted','sold_2_punished'],
    'Đợt thay quân đưa bạn về nhà. Trên cáng cuối cùng chỉ có chiếc áo mang cúc hình hạt đậu. Lần cuối bạn thấy Nerin, cậu còn tỉnh. Chị cậu, Rima, đặt bút vào tay bạn. Nếu có người làm chứng em đã mất, nhà chị sẽ được lĩnh tiền tuất.',
    [take('Kể cho Rima đúng lần cuối bạn gặp Nerin','Rima cất bút. Chị nhận giặt thêm áo để bù khoản tiền thiếu rồi nhờ bạn hỏi từng chuyến quân y.','nerin_wait'),
     take('Ký giấy báo tử để nhà Nerin có tiền qua mùa','Rima lĩnh được tiền. Chị mua lại chiếc giường vừa đem cầm. Còn bạn thuộc lòng cái ngày mình đã ghi bừa.','nerin_pension'),
     take('Gửi áo cho Rima rồi trở lại đơn vị tìm tin','Bạn bàn giao áo, nhận lại phiên gác. Khi kèn gọi, bạn còn tên trong đội Tiên Phong.',tradition('soldier'))]);
  later('soldier_wait',shirt,2,has('nerin_wait'),
    'Nhờ mảnh tin bạn gửi, người khiêng cáng quay lại trạm phía đông đón được Nerin trước khi trạm dời đi. Lá thư đầu tiên đến nhà Rima viết bằng tay trái. Nerin xin về ăn bữa tối và dặn đừng mời cả phố đến nhìn cánh tay đã mất.',
    [end('Dọn bữa tối chỉ có ba người','Nerin nhờ Rima xé giúp miếng bánh rồi kể nốt chuyện chiếc cúc. Tới món cuối, chính cậu hỏi thăm từng nhà trong phố.','Trong bữa cơm đầu tiên về nhà, Nerin được chọn lúc nào kể chuyện cánh tay.'),
     end('Để Nerin tự chọn người tới đón','Bạn gửi giấy bút cùng địa chỉ những người đã đi tìm. Nerin chỉ viết cho người khiêng cáng. Họ về tới bậc cửa cùng lúc nồi súp sôi.','Một người khiêng cáng được mời vào nhà bằng lá thư Nerin tự viết.')]);
  later('soldier_record',shirt,2,has('nerin_pension'),
    'Một y tá mang về sổ trạm. Nerin đã qua đời cạnh bà, muộn hơn ngày bạn ký một mùa. Rima hỏi liệu có phải trả lại phần tiền đã dùng để chuộc giường. Người y tá chờ ngoài cửa với trang sổ có chữ cuối của Nerin.',
    [end('Cùng Rima xin sửa ngày và trả dần khoản chênh','Viên thư lại chia món nợ thành nhiều kỳ. Rima phải nhận thêm đồ giặt. Bù lại chị biết em đã kịp nhờ người gửi về chiếc cúc còn lại.','Ngày mất của Nerin được ghi bằng lời người ở cạnh cậu. Rima giữ cả hai chiếc cúc.'),
     end('Đưa lời nhắn cho Rima và giữ kín trang sổ','Rima chép riêng ngày thật lên mặt dưới ngăn kéo. Chị giữ tiền và bảo bạn từ nay cứ để chị tự kể về em mình.','Ngày giỗ nhà Rima đến sau ngày ghi trên giấy báo tử đúng một mùa.')]);
  const vigil = fork('soldier','soldier_door',['sold_2_draft_dodger'],
    'Sau ngày bạn được loại khỏi danh sách, Nerin đi một mình. Chị Rima của cậu để phần bánh cạnh cửa mỗi tối. Tới mùa lạnh, chị phải chọn giữa ra xếp hàng hỏi tin và ở nhà làm đủ số áo đã nhận giặt.',
    [take('Đi hỏi tin mỗi tuần để Rima giữ được khách','Thứ sáu nào bạn cũng đem về một mảnh giấy, có khi trên đó chỉ ghi tên người trực trạm.','nerin_news'),
     take('Giặt cùng Rima để chị tự đi hỏi','Rima đi khi trời vừa hửng. Bạn học cách giũ cổ áo cho khỏi nhàu và để phần bánh của chị trong khăn.','nerin_laundry'),
     take('Tự ghi danh vào đợt sau để đi tìm Nerin','Lần này chính bạn nộp đơn. Người tuyển quân đóng tên bạn vào sổ bổ sung của đội Tiên Phong.',tradition('soldier'))]);
  later('soldier_supper',vigil,2,{anyFlags:['nerin_news','nerin_laundry']},
    'Nerin chống nạng về nhà. Khi người cuối cùng ra khỏi cửa, cậu gõ vào cái ghế sát mình. “Cậu còn ăn ở đây thứ sáu chứ?”',
    [end('Kéo ghế ngồi lại ăn với Nerin','Nerin than súp nhạt. Bạn chuyền lọ muối. Một lúc sau cả hai mới nhận ra đây là lần đầu suốt bữa chẳng ai hỏi cậu có đau không.','Từ ngày Nerin về, cứ thứ sáu hai nhà lại thiếu một chiếc ghế vì bạn đã bê nó sang ăn cùng.'),
     end('Hẹn Nerin một bữa ở nhà mình','Nhà bạn có bậc cửa cao. Bạn hỏi Nerin muốn qua thế nào rồi làm theo lời cậu. Tới lượt mình mời cơm, cậu bảo để nguyên tấm ván cho người khách kế.','Tấm ván trước cửa nhà bạn được đóng theo lời Nerin, người khách đến ăn tối mỗi tuần.')],
    [when(has('nerin_news'),'Tờ giấy thứ sáu này do Nerin tự mang tới. Cậu chống nạng, gấp nó làm tư như những tờ bạn từng gửi rồi gõ lên ghế cạnh mình. “Cậu còn ăn ở đây thứ sáu chứ?”'),
     when(has('nerin_laundry'),'Rima nhấc thúng áo khỏi chỗ bạn vẫn ngồi vò đồ. Nerin đặt nạng vào đó, chỉ cái ghế kế bên. “Chị kể cậu toàn ăn đứng. Hôm nay ngồi ăn với tớ chứ?”')]);

  // Con người hầu Tháp Ngà
  const classDoor = fork('servant','servant_bench',['servant_1_talent','servant_1_whipped','servant_1_shielded'],
    'Sau chuyện cuốn sách, cô giáo lớp vỡ lòng kê thêm một ghế ở cửa. Giờ học trùng ca nhóm lò. Dì Oda ở nhà bếp chịu đổi ca nếu bạn muốn đi học. Dì cũng có một đứa con mê những nét phấn kia.',
    [take('Nhận chỗ ngồi và nhờ dì Oda nhóm lò','Bạn ngồi sát cửa để còn nghe tiếng chuông bếp. Dì Oda nhận hai ca sáng. Bạn chép bài lên mặt sau các phiếu lĩnh than.','oda_bench'),
     take('Ở lại ca bếp và tập phép trên đồ sứt','Nhớ cách mẹ xoa tro để tìm vết nứt, bạn lần một nét bùa lên chiếc nồi rạn. Vệt cháo quanh đường nứt ngừng rỉ. Tối ấy bạn được giao thêm một cái ấm mất quai.','oda_stove'),
     take('Nhắm tới kỳ khảo hạch chính thức của Tháp','Bạn trả ghế cho lớp vỡ lòng, đi xem điều lệ khảo hạch. Trang dành cho người hầu vẫn để trắng.',tradition('servant'))],
    [when(has('servant_1_shielded'),'Dì Oda chườm khăn lên lưng bạn sau lần đỡ roi thay mẹ. Cô giáo lớp vỡ lòng kê một ghế cạnh cửa. Dì nhận thay ca nhóm lò cho bạn đi học, dù ở nhà con dì cũng đang tập viết.')]);
  later('servant_pupil',classDoor,4,has('oda_bench'),
    'Ivi, con dì Oda, tìm đến với xấp phiếu than bạn từng chép. Em đọc được mặt chữ, nhưng buổi sát hạch thực hành lại trùng lượt nhận củi của nhà bếp. “Em muốn được làm sai trên một cái bùa thật,” Ivi nói.',
    [end('Nhận ca củi để Ivi tự vào thi','Tan ca, bạn gặp Ivi với một ngón tay lọ lem. Em trượt nét cuối. Tuần sau em quay lại lớp, lần này tự xin cô cho làm lại.','Dì Oda từng nhóm lò cho bạn đi học. Nhiều năm sau, Ivi có được cả một buổi sáng để thử sai.'),
     end('Mang dụng cụ sát hạch xuống bếp cho cả ca học','Cô giáo mang ba tấm đồng xuống. Ivi làm nóng một tấm quá tay, Oda chỉ vệt đổi màu. Những người đứng bếp biết đọc dấu ấy trước cả bạn.','Bài thi đầu tiên ở bếp Tháp Ngà có cả nét phấn của cô giáo lẫn dấu tay than của Oda.')]);
  later('servant_hearth',classDoor,4,has('oda_stove'),
    'Lửa tắt ở một nửa lò bánh. Bạn gõ lên lớp men, nghe đúng tiếng nứt của chiếc ấm năm ấy. Trong hộp đồ nghề có chìa khóa gian sửa bếp. Cả ca đứng đợi xem ai sẽ giữ nó.',
    [end('Nhận chìa và canh mẻ bánh đầu tiên','Bạn vá đoạn chịu lửa rồi ngồi chờ. Bánh ở góc trái vẫn hơi cháy. Bạn đánh một vạch trên xẻng để người nối ca biết chỗ phải xoay.','Trong gian sửa bếp, người ta còn dùng vạch cháy trên chiếc xẻng của bạn để xoay mẻ bánh đúng lúc.'),
     end('Treo chìa ở bếp rồi chỉ cả ca nghe vết nứt','Bạn nhắm mắt gõ hai bên thành lò. Đến lượt làm thử, người rửa nồi nghe ra mạch nứt thứ hai mà chính bạn đã bỏ sót.','Chìa gian sửa bếp đen bóng vì qua tay từng người đứng lò.')],
    [when({motherAlive:true},'Ngày thôi trực bếp, {mother} nghe lửa tắt ở nửa lò bánh. Bạn gõ lên men lò. Bà nhận ra tiếng chiếc ấm rạn năm ấy rồi tháo chìa gian sửa bếp khỏi thắt lưng, đặt vào tay bạn.'),
     when({parentDead:'mother'},'Lửa tắt ở nửa lò bánh. Bạn tìm thấy chìa gian sửa bếp trong hộp đồ nghề của mẹ để lại. Gõ lên men lò, bạn nhận ra tiếng chiếc ấm rạn mình từng sửa.')]);

  // Con kẻ trộm Sanctus
  const shears = fork('thief','thief_shears',['thief_1_delivered','thief_1_botched','thief_1_stashed'],
    'Dì Senn, thợ may cuối ngõ, nhận ra đường vá hình chân chim trên tay áo bạn. Dì kể một vụ cũ. Người đã dạy bạn mũi vá ấy từng lấy tiền chuộc kéo của dì. Dì phải may khuy thuê suốt hai mùa mới mua được đôi khác.',
    [{...take('Đưa mẹ đi trước khi Senn báo người trong ngõ','Hai mẹ con bỏ luôn tiền đặt phòng. Bạn chỉ kịp để lại cho đứa bạn sát vách một viên phấn đánh dấu chỗ hai đứa thường ngồi.','senn_left'),require:{motherAlive:true}},
     {...take('Dọn khỏi ngõ và giữ kín chuyện của mẹ','Bạn gửi trả chìa phòng qua đứa bạn sát vách, gửi kèm viên phấn hai đứa vẫn dùng vẽ ô trên sân.','senn_left'),require:{motherAlive:false}},
     take('Xin đơm khuy thuê để trả tiền đôi kéo','Senn cho bạn một túi khuy xương, tính tiền công từng chiếc. Bạn tự ghi cả tiền chỉ để hai bên còn nhìn được nhau.','senn_paid'),
     take('Tìm người của Umbra để hỏi món nợ thật sự','Senn gói kéo lại. Bạn gửi lời đến người quản việc của Umbra và đợi họ đến tính sổ.',tradition('thief'))],
    [when(has('thief_1_delivered'),'Dì Senn nhớ bạn chạy ngang cửa hiệu đêm đem túi ra bến. Nhìn mũi vá ở cổ tay bạn, dì nhận ra đường chỉ của người từng lấy tiền chuộc kéo của mình. “Hồi ấy dì phải đơm khuy hai mùa mới mua lại được kéo.”'),
     when(has('thief_1_botched'),'Dì Senn đã thấy lính lôi bạn đi đêm họ tịch thu chiếc túi. Nay dì chỉ mũi vá trên áo bạn. Người khâu nó từng lấy tiền chuộc đôi kéo của dì. Dì nhớ rõ giá từng chiếc khuy đã phải đơm để trả nợ.'),
     when(has('thief_1_stashed'),'Chiếc túi bạn giấu vẫn nằm sau viên gạch. Dì Senn chẳng hỏi tới nó. Dì chỉ mũi vá trên tay áo bạn. Người dạy bạn đường chỉ ấy từng lấy tiền chuộc kéo của dì. Bạn chợt hiểu dì đến vì một món nợ khác.')]);
  later('thief_old_door',shears,3,has('senn_left'),
    'Đứa bạn sát vách giữ chiếc áo cũ nhà bạn gửi vá trước khi dọn đi. Khi bạn trở về ngõ, người ấy đứng chờ ngay cửa hiệu với viên phấn. Senn đã tháo chỉ lược, tiền công vẫn treo trên bảng.',
    [end('Gõ cửa hiệu và trả công vá bằng chính tên mình','Senn xóa dòng tiền công. “Đôi kéo vẫn là chuyện khác,” dì nói. Bạn gật đầu. Lần sau qua phố, bạn đã có thể chào dì bằng tên.','Một dòng tiền vá áo biến mất khỏi bảng. Ở ngõ cũ, Senn biết tên thật của người quay lại trả.'),
     end('Nhờ người bạn cũ chuyển công vá rồi mang áo về','Người bạn nhận tiền, bọc áo lại bằng tờ giấy kẻ ô. Ngoài lề là địa chỉ của họ khi hết hạn thuê nhà ở ngõ này.','Một địa chỉ viết bằng phấn nối bạn với người hàng xóm từng giữ áo suốt những năm xa ngõ.')],
    [when({motherAlive:true},'Mẹ muốn về lấy chiếc áo đã gửi vá trước ngày hai người dọn đi nhưng ngại bước vào ngõ. Người bạn sát vách ngày xưa mở cửa ngoài. Trong hiệu Senn vẫn chờ tiền công. Mẹ dừng dưới mái hiên, để bạn tự quyết có gõ cửa trong hay không.')]);
  later('thief_coat',shears,3,has('senn_paid'),
    'Hết túi khuy cuối, Senn để bạn cắt sợi chỉ trên chiếc áo cũ của nhà mình. Đôi kéo năm nào đã cùn một bên. Dì đặt vào tay bạn cả áo lẫn cuốn sổ tiền công.',
    [end('Giữ cuốn sổ cùng chiếc áo đã vá','Senn kẹp chiếc khuy đầu tiên vào trong bìa. Bạn mang về một món nợ đã trả hết và còn nguyên từng dòng cho người muốn hỏi.','Trong túi áo vá có một chiếc khuy xương. Nó đáng đúng buổi công đầu tiên Senn ghi cho bạn.'),
     end('Xin học mài kéo ngay ở ngưỡng cửa','Senn cầm một lưỡi, bạn cầm lưỡi kia. Đến lúc hai mép khít nhau, hai người mới đem áo vào. Lần sau bạn đến hiệu chẳng cần mang khuy.','Có một đôi kéo ở Sanctus cứ cùn lại được đặt sẵn bên cửa cho bạn mài.')],
    [when({motherAlive:true},'Mẹ tìm tới nhận áo. Lần đầu chính Senn mở cửa cho bà. Thấy túi khuy đã vơi hết, mẹ hỏi khẽ vì sao bạn không kể. Bạn đưa bà xem những ngón tay chai rồi cả hai cùng nghe Senn tính dòng công cuối.'),
     when({parentDead:'mother'},'Tin mẹ mất đến hiệu trước ngày chiếc áo xong. Chính Senn mở cửa cho bạn tới nhận thay. Dì đã khâu kín túi trong và để nguyên mũi chỉ chân chim của mẹ bên cạnh mũi vá mới.')]);

  // Con lai Beastman tộc Cáo
  const stamp = fork('half_beast','half_beast_stamp',['hbeast_1_controlled','hbeast_1_wild','hbeast_1_embrace'],
    'Ở xưởng làm chuông, mọi người gọi bạn là {name}. Bên họ nội, bạn vẫn là Tai Nắng vì chóp tai trái bắt nắng trước cả hai mắt. Chiếc chuông đầu tay sắp ra chợ. Người thợ đưa bạn mũi khắc, chừa chỗ dưới vành cho chữ ký.',
    [take('Khắc tên học việc {name} dưới vành chuông','Bạn đánh đúng chữ mình đã tập trên bảng công. Người đem chuông đi chợ hứa sẽ đọc to tên thợ nếu có ai hỏi.','fox_workname'),
     take('Khắc tên Tai Nắng mà họ nội vẫn gọi','Bạn khắc thêm một nét ngắn lên chữ cuối như cái tai dựng. Người bán để nguyên nét ấy khi chà sáng vành chuông.','fox_kinname'),
     take('Gác việc học nghề, đưa tin về nhà trước','Có người mặc áo của tòa dị giáo đang hỏi đường về nhà bạn. Chiếc chuông ở lại trên bàn khi bạn chạy đi báo tin.',tradition('half_beast'))],
    [when(has('hbeast_1_wild'),'Sau lần phải bỏ xóm vì con cừu, bạn học việc tại một xưởng chuông mới. Ở đây bạn ký sổ là {name}. Họ nội còn gọi bạn là Tai Nắng. Trên chiếc chuông đầu tay chỉ đủ chỗ cho một tên.'),
     when(has('hbeast_1_embrace'),'Bạn từng để mặc móng vuốt trong đêm trăng. Ở xưởng chuông, chính chiếc móng ấy giữ cho nét khắc khỏi trượt. Trên sổ học việc bạn là {name}, ở nhà là Tai Nắng. Chiếc chuông đầu tay đang chờ chữ ký.')]);
  later('half_beast_aunt',stamp,3,has('fox_workname'),
    'Dì bên ngoại đã lần theo tên {name} từ chiếc chuông chợ tới xưởng. Dì đưa bạn đi viếng bà ngoại. Mấy đứa em họ chuyền nhau chiếc chuông, ngập ngừng chờ bạn tự xưng trước khi mời ngồi gần bàn thờ.',
    [end('Dạy các em gọi mình là Tai Nắng','Đứa nhỏ nhất gọi nhầm thành Tai Ấm. Bạn cụp tai cho nó sờ thử rồi cả đám tập lại. Dì viết cả hai tên lên gói bánh phần bạn mang về.','Ở nhà ngoại, cái tên Tai Nắng được học trong một ngày buồn rồi đem ra gọi cả những ngày vui.'),
     end('Giới thiệu bằng tên trên chuông, kể tên ở nhà riêng cho dì','Dì gật đầu. Khi đưa bạn ra cổng, dì đợi lũ trẻ đi hết mới khẽ gọi Tai Nắng. Bạn quay lại ngay tiếng đầu.','Có người dì biết lúc nào gọi tên người thợ trước đám đông và lúc nào gọi tên ở nhà.')]);
  later('half_beast_uncle',stamp,3,has('fox_kinname'),
    'Bác bên nội nghe người chợ đọc tên Tai Nắng và tìm được bạn. Bác dẫn bạn đến lễ tiễn ông nội, nhờ bạn rung chuông lúc hạ huyệt. Sau lễ, người khắc bia hỏi ghi tên người đem chuông thế nào vào sổ họ.',
    [end('Ghi cả tên học việc và tên nhà vào sổ họ','Bác ghé sát nhìn bạn đánh vần {name}, đọc thử một lần rồi đọc lại cho đúng. Trang sổ còn một vết lõm tròn dưới chân chuông.','Trong sổ họ nội, hai tên cùng nằm trong một dòng, dưới vết hằn của chiếc chuông bạn làm.'),
     end('Để tên Tai Nắng ở sổ họ, mời bác ghé xưởng','Bác đến xưởng với một vành chuông mẻ. Bạn nghe bác hỏi người gác cổng tìm {name}, phát âm chậm từng tiếng như đã tập suốt đường.','Bác bên nội biết gọi bạn qua cả cổng xưởng, dù sổ họ vẫn chỉ đề tên Tai Nắng.')]);

  // Hạt giống Hắc Nguyệt Hội
  const cellar = byId.get('human_arc_cultist_1');
  cellar.choices[1].text = 'Bạn chạy lên thang. Qua khe cửa, bạn thấy Tavi vẫn ngồi ôm đầu gối ở bậc cuối. Hai đứa từng gõ ba tiếng qua vách báo nhau khi người lớn đi ngủ.';
  const letters = fork('cultist','cultist_steps',['cultist_1_fled'],
    'Từ lần chạy khỏi hầm, bạn vẫn để ý cửa thông gió sau nhà. Một hôm có ba tiếng gõ quen thuộc. Tavi luồn ra nửa chiếc thìa gỗ mà hai đứa từng dùng gõ vách. Đầu kia vẫn có bàn tay giữ chặt.',
    [take('Gõ lại rồi chờ Tavi tự trèo ra','Tavi bảo chờ lấy đôi giày. Bạn đếm tới một trăm hai lần trước khi thấy hai đế giày ló qua cửa. Hai đứa chia nhau gác đêm đầu ở ngoài.','tavi_out'),
     take('Để lời nhắn vào cán thìa rồi lùi khỏi cửa','Tavi nhét trả lời vào khe gỗ. Thư đầu chỉ hỏi ngoài ấy trời đã lạnh chưa. Bạn hẹn tới chuyến bánh sau lại ghé.','tavi_letters'),
     take('Để lại thìa và trở về đối diện với cha','Bạn đặt thìa ngang khe làm dấu cho Tavi, rồi trở về căn nhà có cuốn ma đạo thư.',tradition('cultist'))]);
  later('cultist_road',letters,3,has('tavi_out'),
    'Tavi giờ biết đóng đế giày, còn bạn quen nhận ra tiếng bước của nhau từ xa. Một người làm bánh muốn thuê Tavi trọn mùa. Tavi xin một chiếc chìa phòng riêng. “Tớ ngủ thử một đêm mà không phải thay ai gác được chứ?”',
    [end('Giúp Tavi chuyển sang phòng mới rồi về','Bạn bê cái hòm duy nhất tới và gõ ba tiếng trước khi đi. Bên trong có tiếng gõ lại. Đêm đó cả hai đều ngủ quá chuông sớm.','Ba tiếng gõ một thời dùng để chạy trốn trở thành lời chào qua một cánh cửa có khóa riêng.'),
     end('Thuê hai buồng cùng sân, giao Tavi chọn buồng trước','Tavi lấy buồng xa cổng, còn bạn lấy chỗ đón nắng. Hai người thống nhất hôm nào muốn ăn chung mới treo chiếc thìa gỗ lên đinh.','Chiếc thìa trên sân trọ báo một bữa ăn tự nguyện giữa hai người từng phải gác cho nhau ngủ.')]);
  later('cultist_letters',letters,4,has('tavi_letters'),
    'Tavi hẹn bạn ngoài chợ, mang theo cả xấp thư đã gấp bé bằng cán thìa. Tavi tự nguyện ở lại trông những đứa nhỏ trong Hội. “Nếu cậu lại đến để đưa tớ đi, tớ sẽ thôi hẹn.” Tavi đợi bạn trả lời.',
    [end('Giữ lời hẹn chỉ để gặp nhau','Bạn kể chuyện một đôi giày đi mưa kêu cót két. Tavi phì cười. Khi chia tay, chính Tavi chọn ngày gặp lần sau.','Những lá thư sau cùng có cả chuyện vặt. Tavi còn một người bên ngoài Hội để tự tìm đến.'),
     end('Nói thật giới hạn của mình và khép việc chuyển thư','Bạn không muốn mang thư qua cửa Hội nữa. Tavi trả lại nửa chiếc thìa. Hai đứa ngồi ăn hết chiếc bánh mua chung rồi đi về hai phía.','Nửa cán thìa nằm trong túi bạn từ buổi Tavi tự chọn ở lại và bạn tự chọn rời đi.')]);

  // The origin remains in the biography even when a later family or career
  // chapter supplies the last epitaph on the chronicle.
  const memories = {
    soldier:[
      ['nerin_wait','Bạn đã trả lại chiếc áo của Nerin và cùng Rima hỏi tin từng chuyến quân y.'],
      ['nerin_pension','Để Rima chuộc được chiếc giường, bạn từng ký vào một tờ báo tử có ngày mình không biết chắc.'],
      ['nerin_news','Những năm ở lại khu gia quyến, bạn dành từng ngày thứ sáu đi hỏi tin thay Rima.'],
      ['nerin_laundry','Cũng trong những năm Nerin vắng nhà, bạn đã học cách giũ từng cổ áo cho chị cậu.']],
    servant:[
      ['oda_bench','Bạn được ngồi ghế cạnh cửa lớp Tháp Ngà nhờ những phiên lò dì Oda nhận thay.'],
      ['oda_stove','Phép đầu tiên bạn tin dùng nằm ở vết nứt của chiếc nồi, giữa những người đứng bếp Tháp Ngà.']],
    thief:[
      ['senn_left','Khi rời ngõ cũ, bạn đã gửi lại viên phấn cho người bạn sát vách.'],
      ['senn_paid','Ở hiệu Senn, bạn đã trả một món nợ từ đời mẹ bằng những buổi ngồi đơm khuy xương.']],
    half_beast:[
      ['fox_workname','Chiếc chuông đầu tiên ra chợ mang tên {name}, cái tên người trong xưởng vẫn gọi.'],
      ['fox_kinname','Bạn đem cả tên Tai Nắng bên họ nội ra chợ trên vành chiếc chuông đầu tay.']],
    cultist:[
      ['tavi_out','Qua ô cửa thông gió, bạn đợi cho tới khi Tavi tự mang giày trèo ra.'],
      ['tavi_letters','Có một thời, tin tức giữa bạn và Tavi nằm vừa trong cán thìa gỗ.']],
  };
  for (const [origin, entries] of Object.entries(memories)) {
    const arc = data.story.human.arcs['human_bg_' + origin];
    arc.endings.push(...entries.map(([flag,text]) => ({flags:[flag],text})));
  }

  // Scripted deaths use the same family record as a natural death. Divorce and
  // disappearance still leave the person's fate open.
  for (const id of ['human_spouse_death','human_spouse_kidnap','human_spouse_sickness']) {
    for (const choice of byId.get(id).choices) {
      for (const outcome of [choice.success,choice.fail].filter(Boolean)) {
        if (id !== 'human_spouse_death' && !outcome.effects?.loseSpouse) continue;
        delete outcome.effects.loseSpouse;
        outcome.effects.spouseDies = true;
      }
    }
  }
  byId.get('human_spouse_death').choices[1].success.text = 'Giọng {spouse} vọng lên lần cuối, gọi đúng tên bạn rồi tắt. Người phụ lễ ở lại giúp bạn đưa tro về. Từ đó họ xin theo bạn trên đường.';

  // Hai người từng hẹn một mái nhà
  const house = scene('house_offer',{spouse:true},
    'Bản chép dấu nước của bạn giúp một người lái đò tìm lại bến cũ. Trạm bên kia đèo mời bạn làm công theo mùa, ngủ lại trạm. {spouse} vừa nhận trông lò bánh chung vào sáng thứ tư và quý cả đám người cứ để dành chiếc bánh méo nhất cho nhau. Tờ nhận việc cần ghi địa chỉ gửi tiền công.',
    [take('Cùng {spouse} đi tìm nhà ở bên kia đèo','Hai người dò được một gian có cửa sổ nhìn ra bến. {spouse} giao ca thứ tư cho người khác rồi gói cái khuôn bánh méo mang theo.','house_moved'),
     take('Nhận việc theo mùa và giữ hai chỗ ở','Hai người mua đôi hộp thiếc giống nhau để đựng thư. {spouse} giữ nhà và ca lò. Bạn mang một hộp lên trạm.','house_apart'),
     end('Từ chối chuyến đi và nhận chép cho bến nhà','Tiền công chỉ đủ mua giấy. Sáng thứ tư, {spouse} đem tới một chiếc bánh méo, ngồi đọc những cái tên bến đầu tiên bạn viết.','Cuốn sổ địa danh đầu tiên của bến nhà dính một vệt bột bánh của {spouse}.')],
    {trackSpouse:true, stages:['adult','middle','elder'], weight:12});
  const living = {trackedSpouse:'living'};
  const newOven = later('house_new_oven',house,1,{...living,...has('house_moved')},
    'Bên kia đèo, {rememberedSpouse} tìm được người bán đúng thứ bột cũ nhưng chẳng ai rảnh ăn sáng chung. Sáng thứ tư, khuôn bánh nằm lạnh trên bàn. “Hồi trước mình đâu phải ăn vội như thế,” người ấy nói.',
    [take('Đổi phiên trực để hai người có buổi sáng chung','Bạn mất tiền phụ ca sớm. {rememberedSpouse} làm cháy chiếc bánh thứ nhất vì mải nói chuyện. Hai người chia nhau chiếc thứ hai.','house_morning'),
     take('Dành khoản dành dụm để {rememberedSpouse} về thăm lò cũ','Người ấy về một mình, mang sang mảnh giấy ghi giờ nhóm lò của cả hai bến. Lần sau đã có người bên này nhờ đi cùng.','house_visits')]);
  const twoKeys = later('house_two_keys',house,1,{...living,...has('house_apart')},
    'Bạn về sau chuyến đo nước, mang chìa cũ tra vào ổ mới. {rememberedSpouse} đã phải đổi khóa lúc mưa dột làm cửa kẹt. Hai người nhận ra suốt mấy mùa, trong thư toàn chuyện lớn, chẳng ai kể nổi một ngày bình thường.',
    [take('Ngồi nghe hết một ngày ở nhà rồi mới kể chuyện trạm','Bạn biết cái bàn đã dịch sang chỗ sáng để vá áo. {rememberedSpouse} biết vì sao thư hôm trước có vệt bùn ngang tên người nhận.','house_listen'),
     take('Gửi lại chìa, giao cho người ở nhà tự quyết việc nhà','Bạn xin báo ngày về để người ở nhà mở cửa. Đổi lại bạn gửi giờ nước ròng, để {rememberedSpouse} cũng chọn được lúc lên thăm.','house_key')]);
  const moveEnd = later('house_common_table',newOven,2,living,
    'Trạm đổi chủ. Các hộ ở bến mới được chọn giữ gian thuê qua mùa sau. Hai người trải tờ giao kèo lên bàn.',
    [end('Ký tiếp bằng tên cả hai người','{rememberedSpouse} kê bàn sát cửa. Người hàng xóm đứng kể chuyện đủ lâu để bánh nguội. Lần này có người chịu ngồi lại hâm cùng.','Ở bến mới, người ta biết gõ cửa nhà bạn vào sáng thứ tư, khi cả {rememberedSpouse} cũng ở nhà.'),
     end('Dọn về bến cũ và mang chiếc bàn theo','Hai người xin một chân việc theo chuyến ở trạm. Về tới lò quen, {rememberedSpouse} mới phát hiện mặt bàn mang theo in tròn dấu khuôn từ cả hai bến.','Theo bạn và {rememberedSpouse} về nhà là một chiếc bàn in dấu những bữa ăn ở bên kia đèo.')],
    [when(has('house_morning'),'Trạm đổi chủ, hỏi có gia hạn gian thuê. Trên tờ giao kèo dính hai vết bơ của buổi sáng hai người từng bớt ca để dành cho nhau. {rememberedSpouse} lật mặt giấy sạch và hỏi bạn muốn đặt chiếc bàn này ở đâu.'),
     when(has('house_visits'),'Trạm đổi chủ. Người quen từ lò cũ vừa đem bột qua, nằm ngủ nhờ cạnh chiếc bàn hai người mua ở bến mới. {rememberedSpouse} lấy ra tờ gia hạn và vé về. Cả hai nơi giờ đều có người chờ.')]);
  const apartEnd = later('house_last_season',twoKeys,2,living,
    'Mùa chép dấu nước đã xong. Bạn và {rememberedSpouse} mở hai hộp thiếc, đặt lịch đò và chìa khóa giữa bàn. Trạm mời bạn ở tiếp.',
    [end('Trả gian trạm và trở về sống chung','{rememberedSpouse} đưa bạn chìa mới, dặn đừng kê cái bàn về chỗ cũ. Buổi đầu về ở hẳn, bạn phải hỏi cả nơi cất muối.','Ngày trở lại cùng nhà, bạn và {rememberedSpouse} bắt đầu từ việc chỉ nhau lọ muối nằm đâu.'),
     end('Giữ hai chỗ ở và thay nhau đi chuyến đò về','Tới chuyến đầu, chính bạn ở bến đợi. {rememberedSpouse} bước xuống với một gói bánh và cả chìa khóa riêng của gian trạm.','Từ đó cả bạn lẫn {rememberedSpouse} đều từng là người đợi đò và người được đón.')],
    [when(has('house_listen'),'Tờ mời ở lại tới khi bạn đang kể dở một ngày ở trạm. {rememberedSpouse} để bạn kể nốt mới mở hộp thư. Hai người đã biết một buổi bình thường ở mỗi nơi đáng giá những gì.'),
     when(has('house_key'),'Chìa nhà cũ vẫn ở chùm riêng của {rememberedSpouse} như lần bạn gửi lại. Bên cạnh nó là giờ nước ròng dùng cho những chuyến thăm. Trạm mời bạn gia hạn, hai người đặt thêm chiếc chìa gian trạm lên bàn.')]);
  const familyVisit = [
    [moveEnd,'Hai người còn đang giữ một lời hẹn đưa {child} về thăm lò cũ.',
      'Chia năm làm hai mùa để {child} còn dịp về lò cũ',
      'Bạn nhận chép dấu nước vào mùa đò chạy. {rememberedSpouse} hẹn lò cũ giữ một lượt làm bánh cho ngày cả nhà qua đèo. Khuôn nhỏ đã được khắc tên {child}.',
      'Ở hai bên đèo đều có một chiếc khuôn khắc tên {child}, cùng lời mời của hai người bất cứ lúc nào muốn làm bánh.'],
    [apartEnd,'Giữa hai hộp thiếc có tờ lịch bạn dành cho những ngày có thể ở cùng {child}.',
      'Nhận từng chuyến ngắn để dành ngày ở cùng {child}',
      'Trạm chịu chia việc ghi dấu theo chuyến, tiền công cũng vơi đi. {rememberedSpouse} khoanh một vòng lên lịch. Ngày dành cho {child} được viết vào trước ngày đò đi.',
      'Trên tờ lịch của gia đình bạn, có một ngày đề tên {child} mà cả chuyến đò lẫn ca lò đều phải chờ.'],
  ];
  for (const [id,detail,label,text,epilogue] of familyVisit) {
    const event = data.events.find(e => e.id === id);
    event.contextText = [
      ...event.contextText.map(line => when({...line.require, children:1}, line.text + ' ' + detail)),
      ...event.contextText,
    ];
    event.choices.push({...end(label,text,epilogue),require:{children:1}});
    for (const choice of event.choices) choice.effects = {flags:['house_finished']};
  }
  const unfinishedHome = {anyFlags:['house_moved','house_apart'],notFlags:['house_finished']};
  later('house_keepsake',house,1,{...unfinishedHome,trackedSpouse:'bereaved'},
    'Sau lễ tiễn {rememberedSpouse}, trạm gửi trả món tiền công cuối. Trên phong bì vẫn còn địa chỉ hai người đã ghi ngày đầu. Bạn nhận ra nét tay quen ở chữ cuối cùng.',
    [end('Cất mảnh địa chỉ vào đồ riêng để lâu lâu mở xem','Bạn vuốt phẳng nếp gấp, ghi thêm ngày nhận lại. Mỗi lần mở ra, bạn vẫn nhận được nét cuối hơi nghiêng ấy.','Mảnh địa chỉ viết cùng {rememberedSpouse} vừa đúng cỡ túi trong chiếc áo bạn hay mặc.'),
     end('Đem phong bì tới buổi bánh thứ tư','Người ở lò nhận ra nét chữ từ những phiếu cân bột cũ. Bữa ấy ai nhớ một chuyện về {rememberedSpouse} đều có dịp kể, kể cả người chỉ gặp đúng một lần.','Có một sáng thứ tư, tên {rememberedSpouse} được gọi lên giữa những người còn nhớ chiếc bánh méo.')],
    [when({children:1},'Sau khi {rememberedSpouse} qua đời, bạn nhận lại phong bì có địa chỉ hai người từng ghi. Bạn đặt nó cạnh mảnh giấy ghi ngày {child} chào đời. Hai mảnh giấy nằm vừa trong lòng một bàn tay.'),
     when(has('house_moved'),'Khi {rememberedSpouse} qua đời, chiếc khuôn bánh méo vẫn ở bên này đèo. Thư hoàn tiền trạm đến đúng địa chỉ hai người đã chọn. Bạn đặt nó vào lòng khuôn, vừa khít.'),
     when(has('house_apart'),'Sau khi {rememberedSpouse} qua đời, trạm trả lại bọc thư. Hai hộp thiếc giờ ở cạnh nhau. Dưới đáy một hộp còn phong bì có địa chỉ ngày hai người quyết định sống xa.')]);
  later('house_old_address',house,1,{...unfinishedHome,trackedSpouse:'absent'},
    'Lời hẹn chung nhà với {rememberedSpouse} đã khép lại. Phiếu tiền công của trạm vẫn chuyển tới địa chỉ ghi từ mùa cũ. Viên giữ sổ đưa cho bạn phần liên của mình để tự sửa.',
    [end('Ghi địa chỉ hiện tại lên phiếu mới','Bạn trả phiếu cho viên giữ sổ. Chuyến sau người đưa thư đã biết tìm đúng cửa.','Sau mùa làm việc xa, phiếu công mới mang địa chỉ bạn tự chọn cho mình.'),
     end('Giữ liên cũ làm kỷ niệm, xin nhận tiền ở trạm','Bạn gấp phần giấy có hai nét chữ lại. Kỳ sau bạn tự ký nhận tại quầy, bỏ tiền vào túi riêng.','Trên liên giấy cũ, nét chữ bạn và {rememberedSpouse} còn đứng cạnh nhau như mùa đầu tiên.')]);
}

module.exports = {install};
