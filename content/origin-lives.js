// Each account can close in either direction. The second meeting remembers who took which road.
function install(data) {
  function route(id,race,origins,minAge,gap,opening,roads) {
    const add = e => data.events.push({pack:true,lifeChapter:true,_file:'origin-lives',races:[race],...e});
    const first = id+'_opening';
    const root = {id:first,minAge,require:{free:true,origin:origins},text:opening,choices:[]};
    add(root);
    for (const [key, label, deed, reunion, replies, last, endings] of roads) {
      const path = id+'_'+key;
      root.choices.push({label,text:deed,moment:label,effects:{flags:[path]}});
      add({id:path+'_return',after:{id:first,years:gap[0]},require:{free:true,flags:[path]},text:reunion,
        choices:replies.map(([label,text],i)=>({label,text,moment:label,effects:{flags:[path+'_'+i]}}))});
      add({id:path+'_end',after:{id:path+'_return',years:gap[1]},require:{free:true,flags:[path]},text:last,
        contextText:replies.map((reply,i)=>({require:{flags:[path+'_'+i]},text:reply[2]+' '+last})),
        choices:endings.map(([label,text,epilogue])=>({label,text,moment:label,epilogue}))});
    }
    return root;
  }

  const flask=route('life_slime_flask','slime','slime_origin_flask',17,[8,14],
    'Trong rãnh thoát nước, bạn nhận ra dấu men xanh của chiếc bình mình từng tràn ra. Trên mảnh sành có tên Elara và số phòng ở Tháp Ngà. Một người hót bùn sẵn lòng mang mảnh vỡ lên tháp.',[
    ['tower','Theo mảnh sành về Tháp Ngà','Bạn bám dưới quai giỏ. Đến tầng cũ, bạn nhận ra vết bỏng hình cánh lá trên mặt bàn.',
      'Một người học việc tìm thấy sổ tay ký tên Elara. Bên ngày chiếc bình vỡ, dòng ghi kết quả còn bỏ trống. Người học việc đợi bạn tự đặt dấu lên trang.',
      [['In dấu lõi lên trang giấy','Bạn để lại một đốm sáng cạnh vết men.','Người học việc đặt ngón tay cạnh dấu sáng năm xưa. Mỗi lần giấy ướt, hai dấu lại hiện lên cùng nhau.'],['Để họ mang sổ xuống gặp những lõi ngoài rãnh','Người chép quỳ dưới cống cả chiều để phân biệt từng vệt.','Trang sổ trở về cùng sáu vệt khác nhau. Một vệt nhỏ vẫn dính chút đất ở chân tháp.']],
      'Tháp Ngà xin giữ một bản và hỏi bạn muốn ở lại đâu.',
      [['Ở lại làm người dẫn đường cho các lõi mới thức tỉnh','Bạn tìm được một kẽ gạch từ phòng học xuống tận rãnh.','Ở Tháp Ngà, chiếc bình vỡ đầu tiên được để hở cho sinh vật trong đó tự tìm lối ra.'],['Đem bản chép về dưới chân tháp','Người học việc thả bản chép bọc sáp xuống đúng chỗ hẹn.','Các lõi dưới cống biết dấu của mình đã vào sổ, và vẫn còn bản để tự đọc.']]],
    ['drain','Ở lại dưới rãnh và gửi dấu về cho người làm vỡ bình','Bạn ép màng lên mảnh sành. Người hót bùn hứa sẽ mang nó tới bàn cũ.',
      'Một ống đất từ tháp chuyển xuống mảnh giấy có nét chữ của Elara. Cô từng quay lại tìm vệt sáng trên nền phòng. Mép giấy có câu hỏi liệu dưới rãnh còn ánh sáng ấy chăng.',
      [['Gửi lại một giọt ma lực','Giọt sáng bám vào thành ống cho tới khi lên mặt đất.','Từ ấy, mỗi khi ống đất thông suốt, người trên tháp hạ một mảnh kính để hỏi thăm.'],['Dẫn người hót bùn đi xem cả cụm','Ông ngồi chờ đến khi lõi bé nhất chịu sáng.','Người hót bùn đã dạy con gái mình ngồi yên chờ cụm lõi sáng. Cô mang tặng bạn một ống đất mới.']],
      'Vào mùa sửa cống, một lối lên tháp mở ra lần nữa.',
      [['Chừa lối cho lõi nào muốn trở về','Cụm đầu tiên tự bò lên vào một buổi phòng học vắng.','Dưới chân tháp còn một con đường hai chiều cho những sinh vật sinh từ bình vỡ.'],['Dẫn cụm đến một nguồn nước sạch ở xa','Bạn để vệt cuối trên miệng ống rồi đi cùng cả cụm.','Mảnh sành men xanh ở lại chân tháp. Dòng nước mới giữ những vệt sáng do chính các lõi chọn.']]],
  ]);

  const arena=route('life_minotaur_arena','minotaur','minota_origin_arena',35,[3,5],
    'Ngoài cổng Huyết Sa, một đấu sĩ trẻ gọi đúng tên bạn. Cậu từng nghe những người giữ chuồng kể về đứa bé sinh trên cát. Ngày mai tới lượt cậu ra sân lần đầu. Cậu hỏi khi nào một người được quyền xin dừng.',[
    ['bell','Dạy cậu gọi hiệu dừng trước khi bước ra sân','Hai người thử tiếng chuông nhỏ ở cửa phụ cho tới khi người giữ cổng nghe rõ.',
      'Trong trận của người khác, cậu rung chuông và bị giữ lại tiền công. Cậu mang cuộn dây đứt tới nhờ bạn.',
      [['Đến gặp người giữ cổng cùng cậu','Người giữ cổng chịu đứng ra làm chứng.','Người từng mở cổng tự mang chìa khóa tới. Ông đã nghe hiệu chuông từ ngoài phố.'],['Để từng đấu sĩ tự buộc lại dây chuông','Dây đầy nút thắt của những bàn tay khác nhau.','Một đấu sĩ mới chỉ vào nút dây mình đã buộc. Cậu biết tiếng chuông thuộc về cả người sắp thua.']],
      'Cậu học trò cũ đã thành người trông sân. Cậu hỏi ai nên cầm chuông trận tới.',
      [['Trao chuông cho người đứng ngoài sàn đấu','Người trực cổng gọi đấu sĩ dừng ngay khi một người ngã xuống.','Ở Huyết Sa có người nhận công chỉ để nghe lời xin dừng.'],['Đặt hai dây trong tầm tay của đấu sĩ','Cả hai cùng thử dây trước khi nhận trận.','Giữa tiếng reo ở Huyết Sa, người trong sân vẫn có tiếng nói cuối cùng.']]],
    ['walk','Đi cùng cậu ra khỏi cổng trước trận đầu','Hai người lội qua bùn sau chuồng. Cậu tháo đai đấu và mang theo đôi dép của mình.',
      'Cậu kiếm sống bằng nghề đóng dép. Một đứa trẻ đem tới chiếc đai quá rộng, hỏi ở đâu nhận học nghề.',
      [['Xin một chỗ học việc cho đứa trẻ','Cậu đo chân nó rồi đặt nó ngồi vào ghế thấp nhất.','Đôi dép đầu tiên người học việc tự đóng đã mòn. Nó dẫn theo một đứa trẻ khác.'],['Cùng nó đem đai về trả tận cổng','Người gác cổng nhận đai trước hai nhân chứng.','Người giữ chuồng mang đến một chiếc đai đã tháo khóa. Có thêm người muốn trả nó.']],
      'Cậu đấu sĩ năm xưa muốn trả món nợ cho người đã cùng mình bước ra.',
      [['Mở xưởng cho người rời đấu trường','Cánh cửa đầu tiên được đóng bằng da thừa và mở về phía phố.','Từ Huyết Sa có một con hẻm đầy tiếng đục đế giày.'],['Xin cậu giữ một đôi dép cạnh cổng','Cậu chọn đôi bền nhất, đủ lớn cho người khác mang.','Người rời sàn cát có thể đi những bước đầu bằng đôi dép để sẵn cạnh cổng.']]],
  ]);

  const volcano=route('life_minotaur_ash','minotaur','minota_origin_volcano',17,[4,8],
    'Một tiếng gõ vọng lên từ khe nóng nơi lớp vỏ trứng của bạn từng vỡ. Trong khe là một quả trứng sắp nở. Người đốt lò dưới sườn núi sẵn lòng giúp, nhưng chưa ai biết sinh vật bên trong cần bao nhiêu hơi ấm.',[
    ['nest','Ở lại nghe nhịp gõ bên khe nóng','Bạn nằm cạnh khe đến khi tiếng gõ trả lời tiếng móng của mình.',
      'Con non đã tự đi được. Nó cứ trở về khe dù luồng khí nóng đang đổi hướng.',
      [['Dẫn nó tìm một khe khác','Nó gõ lên đá để gọi bạn mỗi lần lạc dấu.','Từ khe bên, một tiếng gõ trả lời bạn. Lần này chính con non đã dẫn một con khác tới.'],['Đắp vách chắn gió cho ổ cũ','Nó tha những hòn đá đầu tiên tới.','Vách đã dày thêm một lớp đá, toàn những hòn nhỏ vừa miệng con non.']],
      'Đến mùa nở sau, tiếng gõ thức bạn dậy một lần nữa.',
      [['Để lứa đầu tự đón tiếng gõ','Bạn chỉ nằm nghe đến khi cả hai nhịp cùng chậm lại.','Trên Đỉnh Hỏa Ngục, lứa con đầu đã biết đợi bên một quả trứng.'],['Nhận canh những ổ ở xa nhất','Móng bạn để lại vòng cung quanh từng khe.','Những ổ lẻ trên sườn núi đều từng có một đêm được canh.']]],
    ['kiln','Nhờ người đốt lò chuẩn bị ổ tro','Bạn mang quả trứng trong vạt áo da xuống lò. Người đốt lò nhường đêm lửa đầu tiên.',
      'Con non trở về lò mang theo vỏ trứng của một ổ khác. Người thợ muốn biết lúc nào có thể dời những quả còn nguyên.',
      [['Dạy người thợ nghe nhịp gõ','Ông đặt tai lên vỏ, đợi cho tới khi có tiếng đáp.','Người học việc ở lò nghe được nhịp gõ mà cả bạn cũng suýt bỏ qua.'],['Chừa một luồng hơi ấm chạy lên núi','Người thợ kê ống đất bên khe cho hơi đi xa.','Ống đất vẫn ấm. Một con non đã tự lần theo luồng hơi xuống lò.']],
      'Người trông lò mới xin bạn chọn chỗ cho những ổ đến sau.',
      [['Giữ một góc lò cho trứng yếu','Mẻ gốm đầu mùa được lùi một đêm.','Ở chiếc lò dưới núi, người thợ luôn nghe tiếng vỏ trứng trước khi nhóm mẻ mới.'],['Giao ổ trên núi cho người học việc','Người học việc mang lên một hòn than còn đỏ.','Đêm đầu bên khe nóng, người thợ trẻ nghe được tiếng gõ từng gọi bạn năm xưa.']]],
  ]);

  const vessel=route('life_slime_vessel','slime',['slime_origin_chest','slime_origin_demon','slime_origin_division','slime_origin_rot'],17,[7,12],
    'Nước rút, để lại một vỏ ốc khô có tiếng ngân mỗi khi lõi bạn chạm vào. Một cụm Slime bé xíu cũng ngân lên. Lần đầu cả cụm có thể gọi nhau qua lớp bùn đục.',[
    ['answer','Đáp từng tiếng gọi trong bùn','Một lõi đáp lại bằng ba nhịp, luôn chậm hơn những lõi khác.',
      'Tiếng ba nhịp một hôm vang lên ở hai nơi. Một lõi mới đang bắt chước.',
      [['Đến tận chỗ cả hai','Hai lõi chạm bạn bằng hai nhịp khác hẳn nhau.','Hai giọng gọi năm ấy đã biết xướng tên riêng.'],['Dạy chúng đợi nhau ngân hết nhịp','Lõi nhanh nằm yên để nghe phần cuối của tiếng chậm.','Khoảng im giữa hai tiếng gọi đủ dài cho một lõi mới cất tiếng.']],
      'Vỏ ốc đã mòn tới mức tiếng ngân chỉ còn thoảng qua.',
      [['Tìm vật cộng hưởng khác cho cả cụm','Mỗi mảnh sành cho một tiếng ngân khác.','Ở đáy dòng bùn, mỗi lõi nhỏ biết chọn âm riêng để gọi nhau.'],['Để hai lõi tự truyền nhịp bằng thân mình','Màng chúng rung đủ để bạn nhận ra từ xa.','Vỏ ốc đã tan mà lời gọi ba nhịp vẫn còn.']]],
    ['listen','Mang vỏ ốc đến chỗ nước đục nhất để lắng nghe','Trong tiếng nước có một nhịp rất khẽ từ dưới lớp bùn.',
      'Mùa khô sau, các lõi bị vùi lại gọi từ lòng đất. Bạn chỉ kịp giữ một đầu vỏ ở trên mặt nước.',
      [['Dạy cụm trên mặt thay lượt lắng nghe','Lõi đầu tiên trực suốt đêm đến khi có tiếng đáp.','Lõi từng trực đêm ấy nghe được một nhịp yếu trước cả khi nước đục.'],['Để lại một đường rỗng trong bùn cho âm truyền','Bạn rút thân mình ra khi thành rãnh đã cứng.','Đường rỗng dưới bùn vẫn vọng tiếng khi bạn chạm nhẹ lên bờ.']],
      'Lũ cuốn mất chiếc vỏ. Dưới bùn lại vang lên tiếng gọi.',
      [['Tìm lõi bị vùi bằng nhịp nó đã học','Cả cụm đợi nó đáp đủ ba lần mới nhấc lớp bùn.','Những lõi từng bị nước vùi giờ vẫn gọi được người tìm mình.'],['Đưa cụm về nền sỏi còn nghe được tiếng nước','Một lõi nhỏ chọn chỗ dừng đầu tiên.','Từ nền sỏi mỗi mùa nước mới đều có tiếng vọng về đón cụm đi muộn.']]],
  ]);

  const elf=route('life_elf_wayfarer','elf',['elf_bg_exiled','elf_bg_war','elf_bg_merchant','elf_bg_wild','elf_bg_ranger','elf_bg_royal','elf_bg_mana','elf_bg_dark','elf_bg_forge'],31,[30,50],
    'Một bà lão Human đưa bạn chùm chìa khóa của những người từng rời Sanctus. Có người đã qua đời dọc đường. Bà muốn biết con cháu họ còn nhận ra căn nhà nào trong phố.',[
    ['doors','Đi tìm những cánh cửa còn vừa chìa','Có ổ khóa mới và có căn bếp vẫn mở được. Bạn đánh dấu hai nơi bằng hai nét khác nhau.',
      'Một gia đình tìm về thấy nhà mình đã có người ở. Người đang ở đó lấy từ xà nhà xuống chiếc áo trẻ con cũ.',
      [['Nhờ hai nhà cùng khâu lại chiếc áo','Họ nhận ra cùng một kiểu chỉ vá.','Hai gia đình mang tấm áo đã nối đủ hai tay tới gặp bạn.'],['Tìm tên người đã cất áo','Một bà thợ giặt nhớ căn gác từng dùng làm chỗ trú.','Cháu người thợ giặt thuộc đường lên căn gác, dù cầu thang đã thay.']],
      'Chiếc chìa cuối cùng nằm trong tay một người chưa bao giờ đặt chân tới phố.',
      [['Cùng họ gõ cửa','Người trong nhà kéo thêm ghế.','Ở con phố cũ có hai gia đình từng về bằng một chìa khóa.'],['Trao lại chìa và địa chỉ cho họ tự quyết','Họ xâu chìa vào dây đeo bên mình.','Có người được quyền giữ một đường về, kể cả khi chưa muốn đi.']]],
    ['names','Ghi lại tên người mang chìa trước khi họ tản đi','Bà đọc chậm cả tên người sống lẫn tên khắc ở mặt sau từng chìa.',
      'Hai đứa cháu nhận cùng một chìa là của nhà mình.',
      [['Nghe lời kể của cả hai nhà','Họ nhớ hai gian bếp từng chung một sân.','Hai đứa cháu trở về cùng một bức vẽ cái sân.'],['Tới tìm người đã rèn chìa','Dấu búa dẫn về hiệu khóa nơi từng làm chìa chung.','Dấu búa cũ đã được người thợ trẻ dập lại trên một miếng đồng.']],
      'Một thế hệ nữa sắp rời phố. Họ gửi cho bạn những cái tên mới.',
      [['Dạy họ tự giữ danh sách người đi','Một đứa trẻ đọc đúng cả hai tên của bà.','Mỗi chuyến rời Sanctus đều có người nhớ tên những người đi bên cạnh.'],['Treo tên ở sân cũ để người về tìm','Người đầu tiên tìm ra một người em đã đổi họ.','Sân chung thành chỗ hẹn của những gia đình từng mất dấu nhau.']]],
  ]);

  const troll=route('life_troll_echo','troll',['troll_origin_ice','troll_origin_cave','troll_origin_forest','troll_origin_swamp','troll_origin_abyss','troll_origin_arena'],18,[5,8],
    'Từ hốc đá vọng lại một tiếng huýt sáo. Một người gánh củi bị lạc đã dùng hơi cuối để gọi. Tiếng bạn đáp dội về hai hướng, và người ấy chờ thêm một dấu hiệu.',[
    ['voice','Ở yên gọi để người lạc lần theo tiếng','Người gánh củi đếm từng tiếng gọi đến khi chạm vào cổ tay bạn.',
      'Một đêm mù, chính người ấy dẫn hai người khác tới nhờ bạn gọi.',
      [['Dạy họ chia nhau từng quãng gọi','Giọng ở xa nhất cũng được một người gần đáp lại.','Một giọng trẻ nay đã thay được bạn ở chặng đầu.'],['Gõ đá theo nhịp dành cho người khản giọng','Ba tiếng ngắn vọng xa hơn lời nói.','Bạn nghe nhịp đá cũ từ chỗ khuất trước khi nhận ra người quen.']],
      'Người gánh củi đã già. Lần này ông xin đứng ở đầu đường.',
      [['Nhường lượt gọi đầu cho ông','Ông gọi bằng đúng nhịp từng đưa mình về.','Giữa sương, người từng đi lạc đã đưa được người khác về.'],['Đi cùng ông đến chỗ khuất tiếng nhất','Hai người đợi ở đó tới sáng.','Trên lối đá có một chỗ luôn dành cho người chưa nghe được tiếng gọi.']]],
    ['shelter','Tìm hốc kín gió để qua đêm cùng người lạc','Ông chẻ thanh củi cuối làm dấu ở cửa rồi ngồi đợi cùng bạn.',
      'Mùa mưa sau, người vào hốc thấy củi đã ướt hết.',
      [['Đục một gờ đá khô để cất củi','Người trú sau xếp củi lên cao hơn một gang tay.','Những thanh củi khô có dấu rìu từ nhiều nhà khác nhau.'],['Rủ người đi qua mang về một bó mỗi lần trú','Người từng lỡ đường mang tới bó đầu.','Đứa bé của người gánh củi đã lớn đủ để mang một bó tới hốc.']],
      'Ở mép hốc có dấu chân mới. Bên trong ai đó vừa nhóm được lửa.',
      [['Để họ tự coi bếp','Người ra về gạt than vào chỗ kín và để lại mồi khô.','Người qua hốc đá tìm được hơi ấm từ bàn tay của người tới trước.'],['Canh lối vào để người cuối cùng cũng thấy lửa','Ánh lửa hiện ra sau vai bạn khi sương xuống.','Trong sương núi, người về muộn còn nhớ một dáng Troll ngồi chờ.']]],
  ]);

  data.events.push({id:'life_slime_steady',_file:'origin-lives',pack:true,lifeChapter:true,races:['slime'],require:{steadyJob:true,free:true},
    text:'Một lõi nhỏ bắt chước dáng bạn và cứ sụp xuống. Bạn nhớ bao lâu mình mới giữ được hình thái đang mang. Lõi nhỏ chờ bạn làm lại thật chậm.',
    choices:[
      {label:'Cho lõi nhỏ tì lên mình để tập',text:'Bạn giữ nguyên đến lúc sức nặng trên màng nhẹ đi. Nó đã tự đứng được.',moment:'Đỡ một lõi nhỏ cho đến khi nó tự giữ được hình',epilogue:'Một lõi nhỏ vẫn nhớ hình dáng đã nâng nó trong buổi tập đầu tiên.'},
      {label:'Dạy nó thử dáng phù hợp với thân mình',text:'Nó nghiêng sang bên rồi tự giữ thăng bằng ở một góc mà bạn chưa từng thử.',moment:'Giúp một lõi nhỏ tìm dáng riêng',epilogue:'Lõi nhỏ lớn lên với một hình dáng do chính nó tìm ra.'},
    ]});

  const lastFlask = data.events.find(e => e.id === 'slime_arc_flask_5');
  lastFlask.choices.push({
    label:'Giữ hình thái đã chọn và ngồi lại với Elara',
    require:{steadyJob:true}, moment:'Ở lại bên Elara trong hình thái mình đã chọn',
    text:'Bạn chạm màng vào bàn tay đang giữ trận pháp. Elara tắt lửa, trải tờ giấy từ chiếc bình đầu tiên ra cạnh bạn. Cô thiếp đi bên nét in mà cả hai cùng nhận ra.',
    effects:{parentDie:'maker',flags:['flask_5_stayed']},
  });
  data.story.slime.arcs.slime_origin_flask.endings.push({flags:['flask_5_stayed'],text:'Trên tờ giấy Elara để lại vẫn còn dấu của khối nhầy đã tự chọn hình dáng cho mình.'});

  function pair(existing, alternatives, reserved) {
    const original = data.events.find(e => e.id === existing);
    if (reserved.length) original.require.origin = data.origins.filter(o =>
      (!o.races?.length || o.races.includes(original.races[0])) && !reserved.includes(o.id)).map(o=>o.id);
    const peers=[original,...alternatives];
    for (const root of peers) root.require.notSeen = peers.filter(e=>e!==root).map(e=>e.id);
  }
  pair('life_minotaur_maze_start',[arena,volcano],[arena.require.origin,volcano.require.origin]);
  pair('life_slime_print_start',[flask,vessel],[flask.require.origin,'slime_origin_chest']);
  pair('life_elf_letter_start',[elf],['elf_bg_exiled','elf_bg_merchant']);
  pair('life_troll_bridge_start',[troll],['troll_origin_ice','troll_origin_cave']);
}

module.exports = {install};
