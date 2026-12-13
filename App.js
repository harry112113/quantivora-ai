
const header = () => (
  <View style={{
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center'
  }}>
    <View style={{
      width: 49,
      height: 49,
      borderRadius: 16,
      backgroundColor: '#17132B',
      borderWidth: 1.5,
      borderColor: '#9365FF',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#54DFFF',
      shadowOpacity: 0.5,
      shadowRadius: 12,
      elevation: 8
    }}>
      <Text style={{
        color: '#54DFFF',
        fontSize: 34,
        fontWeight: '900',
        textShadowColor: '#9365FF',
        textShadowRadius: 10
      }}>Q</Text>
      <View style={{
        position: 'absolute',
        width: 31,
        height: 31,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#9365FF',
        transform: [{ rotate: '35deg' }]
      }}/>
    </View>

    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={{
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: '900',
        letterSpacing: 1.5
      }}>
        QUANTIVORA
      </Text>
      <Text style={{
        color: '#54DFFF',
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 2
      }}>
        N E X U S
      </Text>
      <Text style={{
        color: '#A7A2BE',
        fontSize: 9,
        marginTop: 2
      }}>
        QUANTUM × REAL WORLD ASSETS
      </Text>
    </View>

    <View style={{
      backgroundColor: '#1D1D36',
      borderRadius: 12,
      paddingHorizontal: 11,
      paddingVertical: 9,
      borderWidth: 1,
      borderColor: '#302B4B'
    }}>
      <Text style={{
        color: '#5DE0AE',
        fontSize: 11,
        fontWeight: '900'
      }}>
        {points} PTS
      </Text>
    </View>
  </View>
);
