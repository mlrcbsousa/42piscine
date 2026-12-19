#include "../driver.h"

char	**ft_split(char *str, char *charset);

/* pairs: string charset */
int	main(int argc, char **argv)
{
	INPUTS("hello world  foo", " ", "a,b;;c,", ",;", "", " ", "   ", " ", "nothing", "", "xxhixxthere", "x");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		char	**words = ft_split(in[i], in[i + 1]);

		show(in[i]);
		printf(" by ");
		show(in[i + 1]);
		printf(" -> [");
		for (int k = 0; words && words[k]; k++)
		{
			printf(k ? ", " : "");
			show(words[k]);
			free(words[k]);
		}
		printf("]\n");
		free(words);
	}
	return (0);
}
