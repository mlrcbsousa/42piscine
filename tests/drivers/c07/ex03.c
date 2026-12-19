#include "../driver.h"

char	*ft_strjoin(int size, char **strs, char *sep);

/* the first input is the separator, the rest are joined */
int	main(int argc, char **argv)
{
	INPUTS(", ", "one", "two", "three");
	for (int size = 0; size <= n_in - 1; size++)
	{
		char	*s = ft_strjoin(size, in + 1, in[0]);

		printf("size %d -> ", size);
		show(s);
		printf("\n");
		free(s);
	}
	return (0);
}
