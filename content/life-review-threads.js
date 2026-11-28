const consequences = require('./life-consequences');
const grown = ['adult', 'middle', 'elder', 'ancient'];

function install(data) {
  const add = event => data.events.push({pack:true, lifeChapter:true, _file:'life-review-threads', ...event});
  const choice = (label, text, flags = [], more = {}) => ({
    label, text, effects:{joy:3, flags:[].concat(flags)}, ...more,
  });

  function thread(id, races, minAge, gaps, opening, branches, require = {}, eras) {
    const root = id + '_start';
    add({id:root,races,minAge,eras,require:{free:true,...require},text:opening,
      choices:branches.map(([key, label, decision]) => choice(label, decision, id + '_' + key, {moment:label}))});
    for (const [key,,,fallout,response,alternative,close,decisionA,decisionB] of branches) {
      const path = id + '_' + key;
      const branch = {free:true,flags:[path]};
      const memories = consequences[path.slice('life_'.length)];
      const choices = [response, alternative].map(([label,text], index) =>
        choice(label,text,path+'_decision_'+index,{moment:label}));
      add({id:path+'_return',races,after:{id:root,years:gaps[0]},require:branch,text:fallout,
        choices});
      add({id:path+'_end',races,after:{id:path+'_return',years:gaps[1]},require:branch,text:close,
        contextText:memories.map((text,i) => ({require:{flags:choices[i].effects.flags},text:text+' '+close})),
        choices:[decisionA,decisionB].map(([label,text,epilogue]) => choice(label,text,[],{moment:label,epilogue}))});
    }
  }

  thread('life_dwarf_forge',['dwarf'],25,[12,26],
    'Hai họ dưới Núi Răng Cưa cùng tìm thấy một vỉa quặng nằm giữa đường ranh. Người giữ lò đưa bạn hai cuốn sổ. Một cuốn ghi ai đến trước, cuốn còn lại ghi những nhà có thể cùng đốt lò.',
    [
      ['ledger','Dựng lại sổ ranh từ lời chứng hai họ','Bạn ghi cả lời người đào lẫn lời nhà ở bên dưới.',
        'Tấm bia ranh bị nứt sau khi đường hầm đổi hướng. Hai họ tìm đến cùng một bản sổ mà mỗi bên đọc theo một cách.',
        ['Mời người đào trẻ đọc lời chứng cũ','Họ phát hiện số đo đi từ hai mốc khác nhau.'],['Lập mốc chung trước mặt cả hai họ','Một nhóm thợ không thuộc hai họ đo lại đường hầm.'],
        'Hậu duệ hai họ muốn mở thêm đường hầm. Họ hỏi những nhà chưa có tên trong sổ sẽ được ghi bằng cách nào.',
        ['Giao sổ cho người trực mỏ luân phiên','Mỗi họ trao chìa cho người của họ bên kia vào cuối lượt.','Sổ ranh Núi Răng Cưa vẫn có chỗ cho những người đến đào sau.'],
        ['Cho mở sổ tại lối vào để mọi người tự đối chiếu','Người khiếu nại đầu tiên đánh dấu ngay cạnh dòng của tổ tiên.','Mốc cũ vẫn đứng. Những người sống đời sau có thể sửa cách họ đọc nó.']],
      ['shared','Mở một lò dùng phần quặng góp chung','Hai họ mang mỗi bên một mẻ và để người học việc ghi công.',
        'Lò đã qua một đời thợ. Một họ dùng phần quặng tốt nhất để chuộc lại nợ riêng, khiến ca sau thiếu vật liệu.',
        ['Ghi riêng phần của lò trước khi chia việc','Từ hôm đó mẻ đầu có một người của mỗi họ đứng cân.'],['Đổi công giữ lò lấy phần quặng ứng trước','Hai họ thay người trực suốt mùa lạnh.'],
        'Một thợ học việc muốn khắc dấu của mình lên sản phẩm từ lò chung. Hai họ đều muốn đặt dấu tổ tiên lên trước.',
        ['Để người làm ký tên cạnh dấu lò','Mẻ đầu có ba cái tên, một trong số đó chưa từng có họ dưới núi.','Lò vẫn đỏ lửa. Trên mỗi món rèn còn cả tên người trực tiếp làm.'],
        ['Dùng dấu lò và ghi tên thợ ở sổ mở','Một người mua tới tận lò tìm thợ làm món đồ vừa mua.','Người dưới núi nhận ra dấu lò chung. Họ cũng biết hỏi tên người đã rèn.']],
    ]);

  thread('life_elf_letter',['elf'],31,[34,48],
    'Một nhánh nhỏ rơi từ tán Yggdrasil xuống lối người phàm hay qua. Các Elf trẻ dùng nó khắc bảng tập chữ. Người giữ rừng hỏi bạn có muốn đem bảng về kho hay tìm cách để những người ngoài rừng cùng học.',
    [
      ['teach','Mở lớp viết ở rìa Đại Ngàn','Người đến đầu tiên viết tên nhà mình lên một mảnh vỏ cây.',
        'Người học đầu tiên đã già. Con của họ mang lại một dòng chữ chép sai mà làng đã truyền suốt nhiều năm.',
        ['Mời họ cùng sửa bản cũ','Họ giữ cả bản viết sai để nhớ chữ đã đi đường nào.'],['Để người học dùng chữ theo tiếng làng','Các Elf trẻ ghi hai cách đọc bên cạnh nhau.'],
        'Thế hệ mới muốn sao bảng cho những làng chưa từng thấy Đại Ngàn.',
        ['Để học trò tự dạy ở làng bên','Họ gửi lại mỗi làng một chữ mới.','Nhánh gỗ đã mục. Những người học từ nó tự mang chữ sang làng khác.'],
        ['Mở bàn dạy hai thứ tiếng ngay bên lối rừng','Người học mang câu nói từ nhà tới cho người giữ bảng.','Bàn học còn để hai hàng chữ, một từ Đại Ngàn và một từ người đi qua.']],
      ['keep','Cất nhánh trong kho và ghi lại lý do giữ kín','Bạn khắc ngày đóng kho vào mặt dưới tấm bảng.',
        'Kho qua một đời người giữ. Elf trẻ tìm thấy bảng trong lúc chuyển tài sản và muốn biết vì sao quyết định trước đây chưa từng được công bố.',
        ['Mở buổi đọc bản ghi trước người giữ rừng','Người trẻ nghe xong đặt câu hỏi ngay cạnh bản cũ.'],['Mời người ngoài rừng nói điều họ cần học','Người dự xin bắt đầu từ cách viết địa danh chung.'],
        'Nhánh cũ không còn đủ chắc để học viết. Người giữ kho hỏi bán nó để mua bảng mới hay giữ lại vết khắc đầu tiên.',
        ['Giữ nhánh, mở phòng học bằng gỗ khác','Mảnh nhánh đặt cạnh cửa, nơi ai cũng có thể đọc lời giải thích.','Nhánh cũ nằm ở cửa phòng học mới, bên dưới câu hỏi đầu tiên của học trò.'],
        ['Bán nhánh cũ để mua bảng mới','Người thợ mua lại nhánh để làm cán khắc. Tiền bán mua đủ bảng cho cả lớp, nhưng vết chữ đầu tiên chỉ còn trong bản dập.','Mỗi học trò có một tấm bảng. Bên cửa lớp, bản dập giữ lại nét khắc từ nhánh cây đã bán.']],
    ]);

  thread('life_demon_border',['demon'],22,[13,21],
    'Ở một trạm đổi hàng giữa Ma giới và vùng người, người giữ bếp xin một lối cho những gia đình mất đường về. Lính canh chỉ cho phép người có hàng vào. Bạn có thể mở bàn kiểm chung hoặc tổ chức trao đổi từ hai phía cửa.',
    [
      ['open','Mở sổ cho cả người không có hàng đổi','Người qua cổng đầu tiên ghi một túi bột và tên hai nhà cần nó.',
        'Đời sau người giữ bếp mang sổ trở lại. Một viên quản trạm muốn chỉ giữ tên những ai trả phí.',
        ['Cho mỗi phía cử người cùng ghi sổ','Các gia đình tới qua cửa của chính phía mình rồi đối chiếu ở giữa.'],['Chừa một dòng cấp phần ngoài sổ phí','Người giữ bếp ghi rõ phần nào đã được gửi đi.'],
        'Một đoàn mới đến giữa mùa cạn. Họ xin dùng lại trạm theo lệ cũ nhưng chẳng ai còn chứng kiến ngày mở cửa.',
        ['Trao sổ để hai phía cùng quản','Người giữ bếp mới treo sổ ở nơi ai cũng đọc được.','Sau nhiều đời, người qua trạm vẫn gọi tên những nhà chưa có gì để đổi.'],
        ['Duy trì một ca do chính bạn đứng giữ','Bạn giữ ca đầu tiên và giao phần còn lại cho người coi bếp.','Ở biên giới, ca đầu mỗi mùa vẫn có chỗ cho nhà tới xin phần.']],
      ['separate','Giữ hai lối riêng và mở bàn cân giữa cửa','Hai phía gửi hàng tới, người cân chỉ ghi vật đã nhận.',
        'Hai người kế nhiệm phát hiện một phía đã dùng cân nhẹ hơn. Những người chờ gạo hỏi ai sẽ trả phần thiếu.',
        ['Thay cân trước người của cả hai bên','Người cân đọc thử từng quả cân ngay trước cửa.'],['Trả khoản thiếu từ quỹ trạm rồi mở sổ cân','Một phía gửi thêm công sửa bàn cân sau khi thấy sổ.'],
        'Thời cuộc đổi, hai lối cũ có thể đi thông nhau. Người trẻ hỏi còn cần bàn cân ở giữa cửa không.',
        ['Đưa bàn ra chợ chung','Hai nhóm thợ đặt lại chân bàn trên nền chợ.','Bàn cân từng đứng giữa hai cửa nay đặt ngoài chợ, trong tầm mắt của mọi người.'],
        ['Giữ bàn làm chỗ kiểm kê độc lập','Người đưa hàng tự chọn qua lối nào và có thể tới bàn xin cân lại.','Hai cửa đã thông. Bàn ở giữa vẫn cho người qua một chỗ để đối chiếu.']],
    ], {any:[{job:'none'},{job:['demon_bu','demon_me','demon_bs','demon_spy']}]});

  thread('life_orc_winter',['orc'],15,[3,5],
    'Đã lâu bầy bạn chưa ra trận. Muối thì còn, lương khô sắp hết. Một đoàn xe mang cờ đổi hàng dừng ngoài ranh. Những người trông bếp đề nghị đem muối ra cân, còn người giữ lều muốn giữ mọi thứ qua mùa rét.',
    [
      ['trade','Đổi muối lấy lương và ghi giá công khai','Đoàn xe đặt quả cân ngay trên tảng đá người giữ lều vẫn ngồi.',
        'Đoàn xe trở lại và đòi gấp đôi muối. Người coi bếp hỏi nên trả thêm hay tìm mối đổi khác.',
        ['Cho các nhà biết cân giá mới','Họ đem việc mình có thể làm ra đổi riêng từng phần.'],['Cử người đi tìm chợ khác','Những người trở về kể cả đường đi và người đã giúp.'],
        'Con cháu các nhà muốn chọn người đứng cân cho mùa sau.',
        ['Để các bếp đổi lượt đứng cân','Người trẻ nhất đọc giá trước buổi đổi đầu.','Cuối mùa rét, người đặt quả cân là người do các bếp cử ra.'],
        ['Đưa cân ra chỗ họp chung với đoàn xe','Bên bán và bên mua cùng thử quả cân.','Muối và lương đều được cân trên tảng đá cũ. Ai đứng gần cũng thấy.']],
      ['store','Chia phần còn lại và tổ chức đi tìm củ ăn','Người giữ lều ghi số bếp, rồi người đi tìm chia đường.',
        'Một nhà vừa hết phần muốn mở kho trước ngày quy định. Người giữ chìa xin bạn tới nghe những bếp khác trước khi mở.',
        ['Dành phần trước cho người đang thiếu','Các bếp góp bổ sung ngay khi đoàn tìm củ trở lại.'],['Mở chỗ nấu chung cho cả bầy','Người đi muộn vẫn còn một bát nóng.'],
        'Mùa ấm về. Người trong bầy hỏi nên lấy phần còn lại làm dự trữ hay gửi cho nhóm hàng xóm vừa qua một mùa mất trắng.',
        ['Gửi phần còn lại sang và giữ sổ ngày gieo','Nhóm bên kia gửi người tới giúp mở đất.','Sau mùa rét, hai bầy cùng gieo ở lối từng chỉ dùng để tuần ranh.'],
        ['Giữ kho chung với người giữ chìa luân phiên','Mỗi nhà đưa chìa cho nhà sau khi xong việc.','Mùa sau, kho vẫn có lương và không một lều nào giữ chìa suốt cả năm.']],
    ], {}, ['peace']);

  thread('life_slime_print',['slime'],17,[8,13],
    'Dọc chân hang, các Slime nhỏ hay lần theo vệt ma lực còn đọng. Một đợt nước xóa gần hết dấu. Bạn có thể để lại dấu bằng lớp màng của mình hoặc tìm cho chúng một nơi nước không cuốn qua.',
    [
      ['mark','Để lại vệt sáng dẫn qua đá','Những lõi nhỏ tìm tới nơi ma lực còn đọng mà không phải vượt dòng chính.',
        'Một lớp rêu giữ vệt sáng quá lâu. Slime mới vẫn theo đường cũ dù chỗ trú đã dời.',
        ['Chỉ cách đọc phần ánh sáng mới nhất','Những lõi ở cuối vệt tự dừng lại trước quãng đã tắt.'],['Đặt thêm một dấu mềm dễ chuyển','Mỗi lần nước lên cả nhóm dời dấu cùng nhau.'],
        'Một Slime nhỏ để lại vệt khác với vệt của bạn. Những lõi mới cần chọn dấu nào đáng tin.',
        ['Dạy phân biệt dấu cũ và dấu đang dùng','Hai vệt đặt cạnh nhau, chỉ một vệt được dẫn tiếp.','Những Slime sau bạn đã biết dời đường mà không lạc theo ánh sáng cũ.'],
        ['Để mỗi cụm giữ một đường riêng','Các đường gặp nhau ở nơi nước không cuốn dấu.','Cửa hang có nhiều đường sáng. Lõi nhỏ tự chọn đường quay về.']],
      ['shelter','Tìm hốc tránh dòng cho các lõi nhỏ','Bạn dừng ở từng hốc cho đến khi tìm được chỗ dòng nước chỉ đi ngang phía dưới.',
        'Hốc bắt đầu hẹp khi các lõi lớn lên. Một nhóm muốn chặn người mới đến để giữ ma lực.',
        ['Mở hốc thứ hai bằng cách dời chỗ tích ma lực','Những lõi nhỏ nhất tìm được chỗ ổn định trước.'],['Chia giờ vào hốc giữa các cụm','Các cụm tự đổi khi dòng chính rút xuống.'],
        'Lứa nhỏ đã lớn. Chúng xin dùng hốc cũ làm nơi chờ mỗi khi hang đổi dòng.',
        ['Giữ hốc luôn có một vùng trống','Nhóm cũ mang ma lực dư để lại ngay ngoài cửa.','Dòng nước đổi nhiều lần. Trong hốc vẫn luôn còn một chỗ trống.'],
        ['Cho lứa mới chọn cách chia chỗ','Chúng đặt dấu nhỏ cạnh lối vào để biết giờ về.','Các lõi nhỏ mở đường vào hốc theo dấu do chính chúng đặt.']],
    ]);

  thread('life_lizardman_eggs',['lizardman'],14,[3,6],
    'Mực nước đầm rút nhanh. Bãi ấp trên bờ trống mất lớp bùn giữ ẩm. Người canh tổ hỏi nên dời trứng lên khúc nước ổn định hay giữ lại bãi cũ bằng một lạch dẫn.',
    [
      ['move','Dời những tổ cần nước lên khúc trên','Mỗi người mang một tổ và ghi đúng vị trí đã nhấc nó lên.',
        'Khúc trên đổi nhiệt vào những đêm lạnh. Người canh tổ xin bạn nghĩ cách chia chỗ theo lứa.',
        ['Chừa góc ấm nhất cho tổ chưa nở','Người tới muộn tự đổi giờ canh theo nhiệt bùn.'],['Chia bãi theo độ nóng từng canh giờ','Các nhà đánh dấu nơi mới trên tấm vỏ cây.'],
        'Một lứa từng được dời đã lớn và muốn tự giữ bãi ấp cho lứa sau.',
        ['Trao sổ nhiệt bùn cho lứa từng được dời','Chúng để chỗ cho người cần dời tổ lần đầu.','Bãi trên còn giữ tên những lứa được cứu qua mùa nước cạn.'],
        ['Đưa lệ dời tổ vào cuộc họp hai bờ','Người giữ bãi dưới sang nhận lượt canh đầu.','Hai bãi cùng giữ một lối dời tổ khi mực đầm tụt.']],
      ['channel','Khơi lạch giữ bùn ở bãi tổ cũ','Lạch mở lại lúc chiều, đủ nước cho mép tổ đang khô.',
        'Nước vào bãi nhưng đoạn dưới cạn hơn. Các nhà cuối đầm gọi bạn tới xem vệt bùn đã nứt.',
        ['Đặt giờ dẫn nước theo từng bãi','Người gác lạch đổi chỗ với người canh trứng mỗi buổi.'],['Đào chỗ lắng chung trước khi chia dòng','Nước bớt đục và chảy đều hơn qua bờ dưới.'],
        'Lứa canh mới hỏi cửa lạch nên thuộc về bãi nào.',
        ['Chia việc giữ cửa cho người hai bờ','Họ mở cửa theo vạch mà cả hai đã cùng đo.','Mỗi mùa, hai bờ cùng đọc một vạch ngay cạnh cửa lạch.'],
        ['Dùng lượt mở lạch để dạy người mới canh tổ','Những người học bắt đầu ở bãi thiếu nước nhất.','Lứa canh tổ sau bạn đều từng đứng bên cửa lạch vào mùa nước cạn.']],
    ]);

  thread('life_minotaur_maze',['minotaur'],17,[4,7],
    'Trong mê cung, một đứa trẻ Human đi lạc gõ vào vách theo tiếng chân bạn. Nó chỉ có một viên phấn. Bạn có thể dẫn nó ra đến cửa, hoặc đứng bên vách giúp nó tự đánh dấu đường.',
    [
      ['guide','Đưa đứa trẻ ra tận cửa','Ở chỗ sáng đầu tiên, nó trao bạn viên phấn để giữ cho người đi lạc sau.',
        'Một người vẽ bản đồ tìm tới với viên phấn giống hệt. Đứa trẻ năm xưa đã lớn, muốn mở lối rõ hơn cho khách lạc.',
        ['Vẽ đường qua những chỗ được phép vào','Cả hai cùng bỏ trống những ngả dẫn về nơi ở.'],['Dạy cách nhận biết nơi mê cung thay đổi','Người vẽ bản đồ đánh dấu cả đoạn chỉ tới được theo mùa.'],
        'Người học việc của họ mang nhiều bản đồ tới xin để ở cửa mê cung.',
        ['Để một bản bên ngoài và dạy người giữ cửa cập nhật','Ai đi ngang có thể biết đường đã thay ở chỗ nào.','Ở cửa mê cung luôn có bản đường mới và một viên phấn cho người đến sau.'],
        ['Chỉ trao bản khi người đến thật sự cần đi','Người giữ cửa học chờ khách tự nói muốn tới đâu.','Mê cung giữ được những lối riêng. Người đi lạc vẫn có người đưa về.']],
      ['marks','Chỉ đứa trẻ cách tự đánh dấu đường ra','Nó tập gạch dấu ở nơi hai hành lang gặp nhau rồi tự đi qua cửa.',
        'Một dấu mới xuất hiện ở chỗ rẽ. Đứa trẻ năm xưa đã lớn và đang dùng cách bạn chỉ để dạy người khác.',
        ['Sửa dấu chỉ dẫn vào đường có thể sập','Người học mang bản sao tới cùng kiểm.'],['Cùng người học thử dấu họ tự nghĩ ra','Bạn đi trước một lượt để xem dấu nào còn đọc được sau mưa.'],
        'Người mới học muốn dựng chỗ chờ cạnh cửa cho những gia đình đang tìm người.',
        ['Mở bàn phấn và để gia đình tự ghi tên người lạc','Người canh cửa nhắc xóa từng tên khi họ tìm về.','Tấm bảng ở cửa được xóa từng tên khi người đi lạc trở về.'],
        ['Treo bảng tay chỉ đường cho ai muốn tự lần ra','Người qua cửa thử đọc và quay lại sửa một dấu khó hiểu.','Bạn để lại cách tự tìm đường. Mỗi người đi qua có thể viết thêm một dấu.']],
    ]);

  thread('life_troll_bridge',['troll'],18,[5,8],
    'Cây cầu giữa hai làng gãy nhịp giữa. Người ở một bờ mang dầm, bờ kia mang đá kê. Họ xin bạn đặt nhịp mới hoặc chỉ họ một lối đi qua gầm cầu lúc nước xuống.',
    [
      ['repair','Giúp hai làng dựng lại nhịp cầu','Bạn kê dầm đầu để người hai bờ giữ cùng một lượt.',
        'Một trưởng làng muốn thu phí qua cầu để trả người sửa. Làng bên hỏi ai được miễn khi sang chở lương.',
        ['Ghi rõ phần góp công thay cho tiền','Người ít tiền có thể đăng ký trông cầu một buổi.'],['Để cả hai làng cử người kiểm sổ phí','Các chuyến đi chở lương được kê riêng ngay ở cổng.'],
        'Một nhịp khác bắt đầu cong. Thợ trẻ từ hai bờ hỏi ai sẽ học dựng nhịp mới.',
        ['Cho mỗi làng cử một người học cùng nhau','Họ đỡ cùng một đầu dầm như người cũ từng làm.','Hai làng còn qua cầu và cùng biết dựng lại một nhịp khi cần.'],
        ['Dành kho gỗ chung dưới chân cầu','Người canh mới kê ván để cả hai phía lấy được.','Gỗ dành sửa cầu nằm ở nơi cả hai bờ đều tìm thấy.']],
      ['ford','Mở lối qua nước thấp và dạy cách xem dòng','Người chở rau thử đi đầu, người bờ kia cầm đèn hướng dẫn.',
        'Một đoàn đến muộn muốn qua dù nước đang dâng. Người canh hỏi ai có quyền đóng lối.',
        ['Đặt vạch chung và trao quyền đóng cho người đang trực','Đoàn xe tìm chỗ ngủ và qua lại sáng sau.'],['Tổ chức một bến đợi cho người lỡ giờ','Hai bờ thay nhau mang củi đến bến.'],
        'Người từng qua lối đầu đã già. Họ đem một cột đèn mới tới để bến còn mở cho người đi đường.',
        ['Để hai bờ thay nhau thắp đèn','Mỗi phía nhận một ca trước mùa nước lớn.','Đèn dưới chân cầu sáng nhờ người cả hai làng thay nhau giữ.'],
        ['Đặt đèn cùng dấu nước để ai cũng tự xem','Người đi qua đọc dấu trước khi dắt xe xuống.','Người đến muộn vẫn có đèn và biết khi nào nên đợi nước rút.']],
    ]);

  thread('life_ghoul_names',['ghoul'],55,[25,40],
    'Ở nghĩa địa, mưa xóa mất nhiều chữ trên bia. Bạn còn nhớ vài cái tên từ trước khi thức tỉnh. Người trông mộ hỏi muốn khắc lại theo ký ức hay đi tìm người còn giữ giấy tờ.',
    [
      ['memory','Ghi tên còn nhớ và để trống phần chưa chắc','Bạn đặt vạch nhỏ cạnh những tên chỉ nghe kể một lần.',
        'Một gia đình tìm về và nói tên trên bia đọc gần đúng nhưng thiếu họ. Họ mang bản chép có nét tay người đã khuất.',
        ['Sửa bia trước mặt họ','Bạn khắc thêm họ và giữ lại bản chép trong sổ.'],['Khắc cả hai tên người ấy từng được gọi','Gia đình thêm một dòng nói tên nào được gọi ở nhà.'],
        'Người giữ mộ mới hỏi nên để chỗ trống trên những bia chưa biết tên hay viết một ký hiệu chung.',
        ['Để chỗ trống cho người sau tìm lại','Một gia đình đo thử phần còn lại trước khi mang giấy đến.','Bạn để những chỗ chưa biết còn trống để người sau có thể ghi đúng tên.'],
        ['Ghi vào sổ vị trí từng bia chưa biết tên','Người tìm mộ bắt đầu từ sổ thay vì phải đi qua mọi hàng.','Người tìm tên còn có sổ để bắt đầu, dù trên nhiều bia chữ đã mòn.']],
      ['records','Tìm giấy tờ và hỏi người già trong làng','Bạn đọc lại mỗi tên để người kể có thể sửa.',
        'Hai bản ghi nói cùng một người mang hai họ. Người trông mộ hỏi nên dùng bản gần nhất hay hỏi gia đình từng cho họ ở.',
        ['Hỏi cả hai nhà từng biết người đó','Hai nhà cùng kể vì sao người ấy từng đổi họ.'],['Lưu hai bản ghi cùng ngày tìm thấy','Người trông mộ đánh dấu để ai tới sau biết có hai lời kể.'],
        'Một đứa học việc xin giữ cuốn sổ tìm tên và đặt một bản ở đầu đường vào.',
        ['Trao sổ để người học ghi tiếp','Người đầu tiên tới đã sửa một nét bằng chứng từ của nhà mình.','Sổ tên còn mở. Người tìm mộ có thể sửa lại điều họ biết rõ hơn bạn.'],
        ['Chép một bản để gia đình cùng giữ','Hai bản được so mỗi mùa mưa.','Tên người đã mất còn được giữ ở hai nơi, phòng khi một mái dột.']],
    ]);

  thread('life_merchant_ration',['human'],20,[4,7],
    'Chiến Tranh Tuyến Đầu đóng một trạm thu phí. Đoàn xe của bạn chở lương cho cả thành phố và những làng nhỏ bên đường. Chủ kho đề nghị mua đứt lô hàng nếu bạn giao hết ở cổng thành.',
    [
      ['villages','Giữ phần đã hứa cho các làng','Bạn chép lại lệnh giao hàng, chia từng chuyến theo nhà đang đợi.',
        'Vài làng nhận được lương nhưng bạn đồng hành đã phải vay tiền để thuê xe. Họ hỏi sổ mới có thể ghi phần vốn của mình ở đâu.',
        ['Đặt phần công vận chuyển trước tiền lãi','Các chuyến sau ghi riêng tiền xe ngay cả khi hàng hỏng.'],['Góp vốn cùng các làng lấy xe chạy chung','Người coi xe giữ giờ công khai để ai cũng kịp gửi hàng.'],
        'Thương lộ mở lại. Chủ kho muốn mua riêng đường vận tải bạn đã gây dựng.',
        ['Để lại đường vận tải cho các làng cùng góp xe','Những người giữ xe ký trước, thương nhân được quyền đặt chỗ như mọi người.','Bản đồ thương lộ còn nét mực của những làng từng phải đợi lương.'],
        ['Ký hợp đồng công khai có phần giao cho làng','Các làng nhận bản hợp đồng để tự kiểm ngày xe đến.','Xe hàng vào thành và vẫn dừng ở những làng đã ghi trong sổ.']],
      ['city','Nhận tiền trước để mở một đường hàng thứ hai','Bạn dành lại vốn để thuê người đi đường tránh.',
        'Chủ kho tăng giá ngay sau khi nhận hàng. Người coi xe hỏi bạn có muốn để giá gốc vào sổ công khai.',
        ['Đưa chứng từ cho người giữ chợ','Giá mua và giá bán được treo chung ở nơi cân.'],['Chuyển hàng đợt sau sang kho do các nhà góp vốn','Một người coi kho mới ra nhận chìa trước các chủ hàng.'],
        'Một thương nhân trẻ hỏi bạn phải làm gì khi người mua giàu nhất lại là người giữ cửa.',
        ['Giao họ mẫu hợp đồng có lối thoát','Thương nhân trẻ thương lượng từ hai địa điểm giao hàng.','Người học việc của bạn luôn giữ hai địa chỉ trên vận đơn.'],
        ['Lập quỹ xe dự phòng để người buôn nhỏ có thể đổi đường','Những người góp vốn ký sổ và kiểm lại số bánh xe trước mùa chợ.','Đoàn xe dự phòng còn giữ hàng cho những người không đủ vốn thuê riêng.']],
    ], {job:'human_merchant'}, ['holy_war']);

  thread('life_herbalist_dark',['elf','human'],31,[5,9],
    'Giữa Kỷ Nguyên Tăm Tối, chỗ khám cuối chợ hết thuốc trước khi bóng tối xuống. Người chăm bệnh xin bạn dùng kho dược liệu cho nơi đông người nhất hay chia thành nhiều bếp nấu nhỏ ở những đường khó đi.',
    [
      ['clinic','Giữ một nơi khám chung để ghi đủ người bệnh','Bạn kê thêm ghế chờ cạnh thùng nước và để một người hỏi thăm từng nhà.',
        'Sổ khám có nhiều người đến từ một xóm xa. Họ bỏ mất hai ngày công mỗi lần đến.',
        ['Đổi giờ khám để họ đến sau ca làm','Người trực luân phiên tự xin những ca muộn.'],['Tổ chức một chuyến thuốc về xóm mỗi tuần','Gói thuốc còn ghi tên người phụ trách và ngày quay lại.'],
        'Người chăm bệnh đời sau xin chính thức giữ sổ khám và dạy người mới.',
        ['Trao sổ cùng cách hỏi thăm những người không tới được','Buổi trực đầu tiên của họ bắt đầu bằng việc tìm những nhà vắng tên.','Sổ khám còn một cột cho người chưa đi được tới chợ.'],
        ['Dùng quỹ của chợ để giữ giờ trực hằng tuần','Người mua góp từng đồng khi đi qua bàn khám.','Người coi chợ vẫn dành chỗ cho chiếc ghế chờ đầu tiên.']],
      ['outreach','Chia kho cho các bếp trực ở từng xóm','Người giữ mỗi bếp đem bản ghi về và đổi ca khi chính mình mệt.',
        'Một bếp còn đầy, bếp bên kia hết sạch. Hai người giữ kho cùng tới xin cách đổi thuốc công bằng.',
        ['Để các bếp đọc số dự trữ cho nhau mỗi sáng','Người hết thuốc biết tìm đúng nơi còn phần dư.'],['Dành một phần dự trữ dùng chung ở đầu ngõ','Chìa khoá chuyển theo lượt trực chứ không theo giàu nghèo.'],
        'Đợt bệnh đã lắng. Những người từng trực bếp muốn dùng lại số chỗ ấy khi có đợt sau.',
        ['Tập cho mỗi xóm thay được người trực cũ','Người sắp nhận lượt đi cùng người cũ qua từng bếp.','Những bếp thuốc nhỏ vẫn biết mở lại dù người giữ đầu tiên đã đi.'],
        ['Giữ một sổ chung để ai cần cũng tìm được chỗ trực','Người ở ngõ xa viết thêm đường tới bếp của họ.','Bản đồ tìm thuốc còn treo ở bếp đầu ngõ, có chỗ ghi thêm mỗi mùa.']],
    ], {job:['elf_herb','human_priest']}, ['dark_age']);

  thread('life_keep_books',['human'],21,[4,8],
    'Tòa án dị giáo ra lệnh đem một xe sách ra khỏi kho. Trong đó có bản kể về những người chưa bao giờ được ghi tên trong biên niên thành. Người chép bản hỏi bạn muốn giữ nguyên bản hay chép lại lời họ để phát cho nhiều nhà.',
    [
      ['store','Giữ bản gốc và lập sổ về nguồn gốc từng cuốn','Người chép bản ghi nơi từng cuốn đã được đọc trước khi niêm hộp.',
        'Một năm ẩm làm hỏng vài trang. Người giữ kho có bản chép rời mang một số câu khác bản cũ.',
        ['Bảo tồn cả hai bản cùng ghi chú nguồn','Người đọc biết được câu nào từng đổi dọc đường.'],['Để gia đình được nhắc tới xác nhận tên và năm','Một nhà mang đến nét chữ của người được kể.'],
        'Một thư viện xin nhận hộp sách với điều kiện có người trông nom.',
        ['Mở lịch cho bất kỳ ai xin đọc','Người đầu tiên đến đã nghe bà mình kể lại đoạn cuối.','Những tên từng nằm trong hộp niêm đã có người tới đọc thành tiếng.'],
        ['Trao quyền giữ sách cho những người có tên trong đó','Những gia đình cử người mang ra đọc khi có người hỏi.','Người được ghi tên có quyền cất và đem câu chuyện của mình ra kể.']],
      ['copy','Chép lời quan trọng rồi chia bản ra cho nhiều nhà','Mỗi bản rời kho theo một người đã nghe đọc tận tai.',
        'Vài bản được dùng thành bài hát và rút ngắn câu chuyện. Người chép bản hỏi có cần đặt lời gốc cạnh lời hát.',
        ['In cả lời gốc và lời hát trên cùng một tờ','Ca sĩ đọc tên người kể trước câu đầu tiên.'],['Mời những người có tên trong sách sửa lời hát','Họ xin thêm câu đã từng bị quên.'],
        'Một nhóm học trò muốn dựng bàn sao chép để người khác tự mang bản đi.',
        ['Cho sao chép tự do kèm dòng ghi nguồn','Một bản tới làng xa hơn cả người viết đầu tiên từng đi.','Những người từng chỉ nghe kể nay có thể tự mang một bản về nhà.'],
        ['Dùng tiền công chép trả cho các gia đình lưu lời kể','Họ tập hợp được cả những chuyện trước kia chưa từng vào sổ.','Bàn sao chép còn nhận thêm lời kể của những người từng đứng ngoài kho.']],
    ], {job:['human_scholar','human_bard']});

  const relationships = [
    ['elf', 30, 'Bàn chép thư bên rìa rừng',
      'Bạn và {partner}, người Human vẫn gửi thư qua người canh rừng, đã gặp nhau qua nhiều mùa. Hôm nay người ấy mang cả cuốn sổ thư, hỏi liệu hai người có cùng mở một mái nhà bên lối đi hay không.',
      '{spouse} vẽ thêm một cửa vào căn nhà bên rìa rừng. Người ấy nói có lẽ bạn sẽ còn trông thấy cửa này rất lâu sau khi nét chì đã mờ.',
      'Một người từng học chữ bên bàn của {rememberedSpouse} mang tới một lá thư ghi cả tên người ấy lẫn tên bạn. Người học hỏi muốn đem bàn đi để dạy, hay giữ nó ở lối rừng.',
      'Giữ bàn ở lối rừng để người qua đường có chỗ viết',
      'Người học sửa lại chân bàn. Những người dừng chân bắt đầu để thư ở ngăn dưới.',
      'Qua nhiều mùa lá, bàn của {rememberedSpouse} còn một ngăn cho thư chưa gửi.',
      'Trao bàn cho người học mang đi',
      'Bàn được tháo ra theo từng mảnh, mang đến một làng chưa có chỗ học viết.',
      'Chiếc bàn từng có hai người ngồi nay đứng trong lớp học của một làng xa.'],
    ['dwarf', 25, 'Hai dấu trên vành đèn',
      'Sau nhiều mùa giao hàng qua Núi Răng Cưa, {partner} đem tới chiếc đèn hai người từng sửa. Người ấy hỏi bạn có muốn đốt nó trước cùng một cửa nhà từ nay hay không.',
      '{spouse} đặt cạnh đèn hai chiếc ghế có chiều cao khác nhau. Người ấy hỏi sau này ai sẽ học giữ chiếc đèn còn sáng nếu một chỗ ngồi trống.',
      'Một người Human từng qua cửa xin dùng bản vẽ chiếc đèn của {rememberedSpouse}. Người ấy chỉ có một nét vẽ do người đã khuất để lại, ngay dưới dấu thợ.',
      'Cho người học giữ hai dấu trên vành đèn',
      'Chiếc đèn mới mang cả hai dấu, với chỗ đủ rộng cho tên người làm hôm nay.',
      'Trên vành đèn, dấu của {rememberedSpouse} vẫn ở bên dấu tay bạn.',
      'Đưa bản vẽ ra lò dùng chung',
      'Người đến sau sửa bản gốc cho hợp với những nhà chưa có đèn.',
      'Bản vẽ từ căn nhà hai người còn được dùng để thắp đèn ở những nhà khác.'],
    ['vampire', 201, 'Chiếc ghế cạnh cửa sáng',
      'Nhiều năm qua, {partner} vẫn để một chiếc ghế ngoài cửa mỗi lần bạn đến sau hồi chuông tối. Hôm nay người ấy dọn ghế vào trong và hỏi bạn có muốn xem nơi đây là nhà của cả hai.',
      '{spouse} chuyển chiếc ghế sát cửa sáng. Có những buổi người ấy ngủ trước khi bạn đến. Trên bàn vẫn có một phần giấy để bạn viết điều hôm qua quên nói.',
      'Người coi nhà mở cánh cửa mà {rememberedSpouse} từng để hé. Chiếc ghế vẫn còn. Người ấy hỏi sẽ có ai ngồi ở đó vào những đêm bạn đi xa.',
      'Để ghế cho người tới muộn cần chỗ nghỉ',
      'Người coi nhà đặt một ngọn đèn gần cửa. Đêm sau có người tới xin ngồi đợi.',
      'Chiếc ghế của {rememberedSpouse} còn chỗ cho người tới sau hồi chuông.',
      'Giữ chiếc ghế và đọc những lời hai người để lại',
      'Bạn chép ngày của từng mảnh giấy. Người coi nhà giữ một quyển ở nơi khô ráo.',
      'Qua nhiều đời người giữ nhà, những tờ giấy cạnh ghế vẫn kể về hai người đã chung một mái.'],
  ];
  for (const [race,minAge,keepsake,meeting,living,ending,labelA,endA,epilogueA,labelB,endB,epilogueB] of relationships) {
    const id = 'life_mortal_home_' + race;
    const races = [race];
    add({id:id+'_meeting',races,minAge,stages:grown,partnerRace:'human',require:{free:true,spouse:false,focus:'social'},text:meeting,
      choices:[
        choice('Chung một mái nhà với {partner}', 'Hai người chọn ngày để gặp những người sẽ tới chứng kiến lời hẹn.', [], {effects:{marry:true,joy:8}}),
        choice('Giữ tình bạn và hẹn tiếp tục viết thư', 'Hai người chừa một trang trắng cho lá thư tiếp theo.'),
      ]});
    add({id:id+'_start',races,minAge,stages:grown,trackSpouse:true,require:{free:true,spouse:true,spouseRace:'human'},
      text:'Bạn cùng {spouse} chọn một thứ sẽ ở lại trong căn nhà của hai người qua nhiều năm. ' + keepsake + ' còn nhiều chỗ để ghi thêm ngày tháng.',
      choices:[choice('Cùng giữ một cuốn sổ chung', 'Hai người chọn viết cả những ngày bình thường mình muốn nhớ.',id+'_book',{moment:keepsake}),
        choice('Dạy một người trẻ thay hai người giữ chỗ này','Mỗi buổi đến học, người ấy đem theo một điều đã làm được.',id+'_learner',{moment:keepsake})]});
    add({id:id+'_return',races,after:{id:id+'_start',years:2},require:{free:true,
      anyFlags:[id+'_book',id+'_learner'],any:[{trackedSpouse:'living'},{trackedSpouse:'bereaved'}]},text:living,
      contextText:[
        {require:{trackedSpouse:'bereaved'},text:'Sau khi {rememberedSpouse} qua đời, người từng ghé nhà đem trả một thứ hai người đã cho mượn. Bạn thấy trên đó vẫn còn ngày ghi từ lần đầu gặp.'},
        {require:{flags:[id+'_learner']},text:living + ' Người học việc đã tới. Họ đem theo một thứ do chính mình làm để hai người nhận xét.'},
      ],
      choices:[choice('Ghi lại một ngày bình thường đã sống cùng nhau','Bạn giữ ngày ấy bên cạnh nét chữ do chính hai người để lại.',[],{moment:'Ghi lại một ngày ở chung mái nhà'}),
        choice('Chia sẻ kỷ niệm với người từng ghé nhà','Người nghe kể thêm một chi tiết hai người đã quên mất.',[],{moment:'Chia sẻ kỷ niệm ở mái nhà cũ'})]});
    add({id:id+'_end',races,after:{id:id+'_return',years:2},require:{free:true,trackedSpouse:'bereaved'},text:ending,
      choices:[choice(labelA,endA,[],{moment:labelA,epilogue:epilogueA}),choice(labelB,endB,[],{moment:labelB,epilogue:epilogueB})]});
  }

  for (const [era,text,a,b] of [
    ['peace','Tin đình chiến tới nơi bạn đang sống. Trạm gác mở lối cho người trở về, nhưng giấy tờ của nhiều người đã thất lạc.',
      ['Giúp những người trở về ghi lại tên và nơi ở','Người coi trạm mở một cuốn sổ cho những nhà chưa có giấy.'],
      ['Dành sức xây lại lối đi của khu mình','Người trong khu nhờ bạn đánh dấu đường có thể đi qua an toàn.']],
    ['holy_war','Chiến Tranh Tuyến Đầu khiến người giữ trạm đổi luật. Các nhà phải kê lương thực và số người có thể rời đi để phục vụ tuyến trước.',
      ['Xin đứng ra giữ phần lương cho các nhà còn lại','Bạn kê số bếp cần được giữ phần trước khi trạm niêm sổ.'],
      ['Chuẩn bị đường đi cho những người phải rời nhà','Bạn cùng người giữ trạm chép sơ đồ nơi đoàn có thể dừng.']],
    ['dark_age','Kỷ Nguyên Tăm Tối bắt đầu. Một đường buôn đóng cửa ngay lúc giá lương tăng. Người cùng xóm hỏi bạn sẽ giữ đồ dự trữ hay mở thêm nơi trao đổi.',
      ['Góp phần dự trữ vào kho chung','Những người phụ trách đọc số phần được góp trước khi khóa kho.'],
      ['Tìm một đường trao đổi cho những nhà không tới được chợ','Bạn ghi địa điểm từng nhà có thể gặp để đổi hàng.']],
    ['demon_lord','Tin Ma Vương Giáng Thế tới trước đoàn xe cuối cùng. Đường lớn chật người, còn người giữ cửa đợi một danh sách những nhà cần đưa đi trước.',
      ['Lập danh sách cho chuyến sơ tán đầu tiên','Bạn để người trực cửa đối chiếu tên ở từng bếp trước khi xe đi.'],
      ['Ở lại ghi đường tránh và chỗ trú','Những người đến sau tìm được bảng đường trước khi cửa lớn đóng.']],
  ]) {
    add({id:'life_era_'+era,once:false,eraTransition:true,eras:[era],text,
      contextText:[{require:{captiveKinds:['prison','slave','arena','bound']},text:'Tin về thời đại mới đến nơi bạn bị giữ. Việc cấp phần thay đổi ngay trong ngày. Người giữ lối hỏi ai có thể giúp những người ở bên trong biết lịch mới.'}],
      choices:[
        {...choice(...a), require:{free:true}, effects:{joy:4,wealth:-2}, moment:a[0]},
        {...choice(...b), require:{free:true}, effects:{fame:2,INT:1}, moment:b[0]},
        {...choice('Ghi lại lịch cấp phần và báo cho người cùng chỗ','Người tới nhận phần sau bạn đã biết phải đợi tới giờ nào.'),
          require:{captiveKinds:['prison','slave','arena','bound']}, moment:'Ghi lịch cấp phần khi thời đại đổi'},
      ]});
  }
}

module.exports = {install};
